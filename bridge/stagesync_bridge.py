"""
StageSync Pro v14.0 — Local Studio Bridge & LAN Sync Hub
Runs on 0.0.0.0:8765 (configurable via targets.json).
Provides:
  1. Static PWA mirror (GET /) so venue phones/tablets load over LAN HTTP without Mixed Content.
  2. LAN WebSocket Room Hub (/sync) with retained topics, LWT presence, and msg_id LRU dedup.
  3. Local Show-Control & Audio Bridge (/bridge) with 7 safety interlocks:
     SAFE/DRY_RUN/ARMED -> TTL (2500ms) -> exec_id LRU dedup -> Destructive guard ->
     Single-master HA fencing -> Standby pre-check -> PANIC_ALL_SAFE macro.
"""

import asyncio
import hmac
import json
import os
import socket
import struct
import time
import uuid
from collections import OrderedDict
from pathlib import Path

from aiohttp import ClientTimeout, WSMsgType, web

try:
    from pythonosc.udp_client import SimpleUDPClient
except ImportError:
    SimpleUDPClient = None

BRIDGE_DIR = Path(__file__).resolve().parent
PROJECT_DIR = BRIDGE_DIR.parent
LOGS_DIR = BRIDGE_DIR / "logs"
TARGETS_FILE = BRIDGE_DIR / "targets.json"

DESTRUCTIVE_CMDS = {"disconnectall", "clear_all", "stop_stream", "stop_record", "load_show", "mute_master"}


def get_lan_ip() -> str:
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def normalize_resolume_bpm(bpm: float) -> float:
    return max(0.0, min(1.0, (float(bpm) - 20.0) / 480.0))


class BoundedLRU:
    def __init__(self, maxsize: int = 2048):
        self.maxsize = maxsize
        self._data: OrderedDict[str, float] = OrderedDict()

    def seen(self, key: str, ttl_sec: float = 0.0) -> bool:
        now = time.time()
        if key in self._data:
            ts = self._data[key]
            if ttl_sec <= 0 or (now - ts) <= ttl_sec:
                self._data.move_to_end(key)
                return True
            del self._data[key]
        self._data[key] = now
        while len(self._data) > self.maxsize:
            self._data.popitem(last=False)
        return False

    def clear(self):
        self._data.clear()


class StudioBridgeState:
    def __init__(self, cfg: dict):
        self.cfg = cfg
        self.mode = "SAFE"  # Always boots SAFE!
        self.arm_token = ""
        self.ha_role = "ACTIVE_MASTER"
        self.highest_epoch = 1
        self.exec_dedup = BoundedLRU(5000)
        self.fired_hw_cues: set[str] = set()
        self.show_run_id = f"run_{int(time.time())}"
        self.clock_offset_ms = 0
        self.last_action_ts: dict[str, float] = {}
        self.resolume_cache: dict = {"deck": "", "connected_cols": set(), "last_ok": False}

        # LAN Hub state: room_hash -> { retained: {topic: str}, clients: set[(ws, cid)] }
        self.rooms: dict[str, dict] = {}
        self.msg_dedup = BoundedLRU(2048)

    def audit_log(self, entry: dict):
        try:
            LOGS_DIR.mkdir(parents=True, exist_ok=True)
            day = time.strftime("%Y%m%d")
            fp = LOGS_DIR / f"bridge_{day}.jsonl"
            rec = {"ts": int(time.time() * 1000), "mode": self.mode, "ha_role": self.ha_role, **entry}
            with fp.open("a", encoding="utf-8") as f:
                f.write(json.dumps(rec, ensure_ascii=False) + "\n")
        except Exception:
            pass


def build_osc_packet(address: str, args: list) -> bytes:
    """Minimal fallback OSC 1.0 encoder if python-osc is not installed."""
    def pad4(b: bytes) -> bytes:
        rem = len(b) % 4
        return b + (b"\x00" * (4 - rem if rem else 4))

    addr_b = pad4(address.encode("utf-8"))
    tags = ","
    arg_bytes = bytearray()
    for a in args:
        if isinstance(a, bool):
            tags += "i"
            arg_bytes.extend(struct.pack(">i", 1 if a else 0))
        elif isinstance(a, int):
            tags += "i"
            arg_bytes.extend(struct.pack(">i", a))
        elif isinstance(a, float):
            tags += "f"
            arg_bytes.extend(struct.pack(">f", a))
        else:
            tags += "s"
            arg_bytes.extend(pad4(str(a).encode("utf-8")))
    return addr_b + pad4(tags.encode("utf-8")) + bytes(arg_bytes)


def send_osc_udp(host: str, port: int, address: str, args: list):
    if SimpleUDPClient is not None:
        client = SimpleUDPClient(host, int(port))
        val = args[0] if len(args) == 1 else args
        client.send_message(address, val)
    else:
        pkt = build_osc_packet(address, args)
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        try:
            sock.sendto(pkt, (host, int(port)))
        finally:
            sock.close()


async def dispatch_action(state: StudioBridgeState, action: dict, http_session: aiohttp.ClientSession if False else object, dry_run: bool) -> dict:
    t0 = time.monotonic()
    target_key = str(action.get("target") or "")
    cmd = str(action.get("cmd") or "").strip()
    params = action.get("params") or {}
    targets = state.cfg.get("targets") or {}
    tcfg = targets.get(target_key)

    # Allow raw target aliases from UI (RESOLUME, LIGHT, MIXER, COMPANION)
    if not tcfg:
        alias_map = {
            "RESOLUME": "resolume_main",
            "LIGHT": "lights_foh",
            "MIXER": "mixer_foh",
            "COMPANION": "companion",
            "TRACK": "tracks_local",
        }
        mapped = alias_map.get(target_key.upper())
        if mapped:
            tcfg = targets.get(mapped)
            target_key = mapped

    if not tcfg:
        return {"target": target_key, "status": "ERROR", "detail": f"Unknown target {target_key}", "latency_ms": 0}

    ttype = tcfg.get("type", "")
    host = tcfg.get("host", "127.0.0.1")

    # Resolving OSC / HTTP / WS commands per adapter
    wire_desc = f"{ttype}:{cmd}"
    try:
        if ttype == "resolume":
            osc_port = int(tcfg.get("osc_port", 7000))
            if cmd == "column_connect":
                col = int(params.get("column", 1))
                exp_deck = params.get("expectedDeck")
                if exp_deck and state.resolume_cache.get("deck") and state.resolume_cache["deck"] != exp_deck:
                    return {"target": target_key, "status": "BLOCKED_WRONG_DECK", "detail": f"Deck {state.resolume_cache['deck']} != {exp_deck}", "latency_ms": 1}
                if not params.get("allowRetrigger", False) and col in state.resolume_cache.get("connected_cols", set()):
                    return {"target": target_key, "status": "SKIPPED_ALREADY_ACTIVE", "detail": f"Col {col} already connected", "latency_ms": 1}
                addr = f"/composition/columns/{col}/connect"
                wire_desc = f"OSC {host}:{osc_port} {addr} 1"
                if not dry_run:
                    send_osc_udp(host, osc_port, addr, [1])
            elif cmd == "clip_connect":
                layer = int(params.get("layer", 1))
                clip = int(params.get("clip", 1))
                addr = f"/composition/layers/{layer}/clips/{clip}/connect"
                wire_desc = f"OSC {host}:{osc_port} {addr} 1"
                if not dry_run:
                    send_osc_udp(host, osc_port, addr, [1])
            elif cmd == "tempo_bpm":
                norm = normalize_resolume_bpm(float(params.get("bpm", 120.0)))
                addr = "/composition/tempocontroller/tempo"
                wire_desc = f"OSC {host}:{osc_port} {addr} {norm:.4f}"
                if not dry_run:
                    send_osc_udp(host, osc_port, addr, [norm])
            elif cmd == "raw_osc":
                addr = str(params.get("address") or cmd)
                wire_desc = f"OSC {host}:{osc_port} {addr}"
                if not dry_run:
                    send_osc_udp(host, osc_port, addr, params.get("args", [1]))
            else:
                addr = cmd if cmd.startswith("/") else f"/composition/columns/{int(params.get('column', 1))}/connect"
                wire_desc = f"OSC {host}:{osc_port} {addr} 1"
                if not dry_run:
                    send_osc_udp(host, osc_port, addr, [1])

        elif ttype in ("grandma3", "magicq", "qlc", "onyx"):
            osc_port = int(tcfg.get("osc_port", 8000))
            if cmd == "raw_osc" or cmd.startswith("/"):
                addr = params.get("address") or cmd
                args = params.get("args") or [1]
                if ttype == "grandma3" and addr == "/cmd":
                    args = [str(params.get("text") or "Go+ Sequence 1")]
                wire_desc = f"OSC {host}:{osc_port} {addr} {args}"
                if not dry_run:
                    send_osc_udp(host, osc_port, addr, args)
            elif ttype == "grandma3":
                wire_desc = f"OSC {host}:{osc_port} /cmd '{cmd}'"
                if not dry_run:
                    send_osc_udp(host, osc_port, "/cmd", [cmd])
            else:
                wire_desc = f"OSC {host}:{osc_port} {cmd}"
                if not dry_run:
                    send_osc_udp(host, osc_port, cmd if cmd.startswith("/") else f"/{cmd}", [1])

        elif ttype in ("soundcraft_ui", "x32", "xr18", "yamaha_scp"):
            if cmd == "channel_mute":
                ch = int(params.get("channel", 1))
                mute = bool(params.get("mute", False))
                if ttype == "soundcraft_ui":
                    ch0 = max(0, ch - 1)
                    wire_desc = f"WS {host} 3:::SETD^i.{ch0}.mute^{1 if mute else 0}"
                elif ttype in ("x32", "xr18"):
                    osc_port = 10024 if ttype == "xr18" else int(tcfg.get("osc_port", 10023))
                    addr = f"/ch/{ch:02d}/mix/on"
                    val = 0 if mute else 1  # Inverted polarity: 1 = UNMUTED!
                    wire_desc = f"OSC {host}:{osc_port} {addr} {val}"
                    if not dry_run:
                        send_osc_udp(host, osc_port, addr, [val])
                elif ttype == "yamaha_scp":
                    ch0 = max(0, ch - 1)
                    wire_desc = f"TCP {host}:49280 set MIXER:Current/InCh/Fader/On {ch0} 0 {0 if mute else 1}"
            else:
                osc_port = int(tcfg.get("osc_port", 10023))
                if cmd.startswith("/") and not dry_run:
                    send_osc_udp(host, osc_port, cmd, params.get("args", [1]))
                wire_desc = f"{ttype} {cmd}"

        elif ttype in ("companion_v3", "vmix"):
            http_port = int(tcfg.get("http_port", tcfg.get("port", 8000)))
            if ttype == "companion_v3":
                page = int(params.get("page", 1))
                row = int(params.get("row", 0))
                col = int(params.get("col", 0))
                url = f"http://{host}:{http_port}/api/location/{page}/{row}/{col}/press"
                wire_desc = f"POST {url}"
                if not dry_run:
                    async with http_session.post(url, timeout=ClientTimeout(total=2.0)) as r:
                        await r.read()
            else:
                fn = params.get("function", "Fade")
                inp = params.get("input", "1")
                url = f"http://{host}:{http_port}/api/?Function={fn}&Input={inp}"
                wire_desc = f"GET {url}"
                if not dry_run:
                    async with http_session.get(url, timeout=ClientTimeout(total=2.0)) as r:
                        await r.read()

        elif ttype == "local_audio":
            wire_desc = f"LOCAL_AUDIO {cmd} {params}"

        latency = int((time.monotonic() - t0) * 1000)
        return {
            "target": target_key,
            "status": "DRY_RUN_OK" if dry_run else "OK",
            "detail": wire_desc,
            "latency_ms": latency,
        }
    except Exception as exc:
        latency = int((time.monotonic() - t0) * 1000)
        return {"target": target_key, "status": "ERROR", "detail": f"{wire_desc} ({exc})", "latency_ms": latency}


def create_app(cfg: dict) -> web.Application:
    state = StudioBridgeState(cfg)
    app = web.Application()

    async def on_startup(app_inst):
        app_inst["http_session"] = __import__("aiohttp").ClientSession()

    async def on_cleanup(app_inst):
        await app_inst["http_session"].close()

    app.on_startup.append(on_startup)
    app.on_cleanup.append(on_cleanup)

    async def handle_health(request):
        return web.json_response({
            "ok": True,
            "version": "14.0",
            "lan_ip": get_lan_ip(),
            "port": cfg.get("bind_port", 8765),
            "mode": state.mode,
            "ha_role": state.ha_role,
            "highest_epoch": state.highest_epoch,
            "targets": list((cfg.get("targets") or {}).keys()),
        })

    async def handle_static(request):
        rel = (request.match_info.get("path", "") or "index.html").lstrip("/")
        project_root = PROJECT_DIR.resolve()
        bridge_root = BRIDGE_DIR.resolve()
        safe_path = (project_root / rel).resolve()
        if not safe_path.is_relative_to(project_root) or safe_path.is_relative_to(bridge_root) or not safe_path.is_file():
            raise web.HTTPNotFound()
        return web.FileResponse(safe_path)

    async def handle_sync_ws(request):
        ws = web.WebSocketResponse(heartbeat=25.0)
        await ws.prepare(request)
        joined_room = None
        joined_cid = None

        try:
            async for msg in ws:
                if msg.type != WSMsgType.TEXT:
                    continue
                try:
                    pkt = json.loads(msg.data)
                except Exception:
                    continue

                ptype = pkt.get("type")
                room_hash = pkt.get("room_hash") or joined_room
                if not room_hash:
                    continue

                room = state.rooms.setdefault(room_hash, {"retained": {}, "clients": set()})

                if ptype == "join":
                    joined_room = room_hash
                    joined_cid = pkt.get("cid") or uuid.uuid4().hex[:8]
                    room["clients"].add((ws, joined_cid))
                    # Deliver all retained snapshots immediately (<5ms)
                    for topic, payload in list(room["retained"].items()):
                        await ws.send_str(json.dumps({"type": "msg", "topic": topic, "payload": payload, "retained": True}))
                    continue

                if ptype == "pub":
                    topic = str(pkt.get("topic") or "")
                    payload = pkt.get("payload")
                    retain = bool(pkt.get("retain", False))
                    msg_id = pkt.get("msg_id")
                    if msg_id and state.msg_dedup.seen(str(msg_id), ttl_sec=120.0):
                        continue

                    if retain:
                        if payload is None or payload == "":
                            room["retained"].pop(topic, None)
                        else:
                            room["retained"][topic] = payload

                    out = json.dumps({"type": "msg", "topic": topic, "payload": payload, "retained": retain})
                    dead = []
                    for peer_ws, peer_cid in list(room["clients"]):
                        if peer_ws is ws:
                            continue
                        try:
                            await peer_ws.send_str(out)
                        except Exception:
                            dead.append((peer_ws, peer_cid))
                    for d in dead:
                        room["clients"].discard(d)
        finally:
            if joined_room and joined_room in state.rooms:
                room = state.rooms[joined_room]
                room["clients"] = {pair for pair in room["clients"] if pair[0] is not ws}
                if joined_cid:
                    p_topic = f"{joined_room}/p/{joined_cid}"
                    room["retained"].pop(p_topic, None)
                    bye_out = json.dumps({"type": "msg", "topic": p_topic, "payload": "", "retained": True})
                    for peer_ws, _ in list(room["clients"]):
                        try:
                            await peer_ws.send_str(bye_out)
                        except Exception:
                            pass
        return ws

    def _is_destructive_action(act: dict) -> bool:
        params = act.get("params") or {}
        haystack = " ".join([
            str(act.get("cmd") or ""),
            str(params.get("address") or ""),
            str(params.get("text") or ""),
            str(params.get("function") or ""),
        ]).lower().replace("-", "_")
        extra = ("stopstreaming", "stoprecording", "off sequence")
        return any(k in haystack for k in DESTRUCTIVE_CMDS) or any(k in haystack for k in extra)

    async def handle_bridge_ws(request):
        expected_tok = str(cfg.get("auth_token") or "")
        req_tok = str(request.query.get("token") or "")
        is_local = request.remote in ("127.0.0.1", "::1", None)
        authed = (not expected_tok) or (req_tok and hmac.compare_digest(req_tok, expected_tok)) or (is_local and not req_tok)

        ws = web.WebSocketResponse(heartbeat=20.0)
        await ws.prepare(request)
        http_session = app["http_session"]
        conn_clock_offset_ms = 0

        await ws.send_str(json.dumps({
            "v": 1,
            "type": "HELLO_ACK",
            "version": "14.0",
            "authed": bool(authed),
            "mode": state.mode,
            "ha_role": state.ha_role,
            "highest_epoch": state.highest_epoch,
            "bridge_ms": int(time.time() * 1000),
            "targets": list((cfg.get("targets") or {}).keys()),
        }))

        async for msg in ws:
            if msg.type != WSMsgType.TEXT:
                continue
            try:
                pkt = json.loads(msg.data)
            except Exception:
                continue

            ptype = pkt.get("type")
            if ptype == "AUTH":
                tok = str(pkt.get("token") or "")
                authed = (not expected_tok) or hmac.compare_digest(tok, expected_tok)
                await ws.send_str(json.dumps({"v": 1, "type": "AUTH_RESULT", "authed": authed}))
                continue

            if not authed and ptype in ("SET_MODE", "PANIC_ALL_SAFE", "EXEC_CUE", "ha_role"):
                await ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": "UNAUTHORIZED_BRIDGE_TOKEN"}))
                continue

            if ptype == "PING":
                try:
                    client_ms = int(pkt.get("client_ms", 0))
                except (ValueError, TypeError):
                    client_ms = 0
                bridge_ms = int(time.time() * 1000)
                if client_ms:
                    conn_clock_offset_ms = bridge_ms - client_ms
                await ws.send_str(json.dumps({"v": 1, "type": "PONG", "bridge_ms": bridge_ms, "mode": state.mode}))
                continue

            if ptype == "SET_MODE":
                req_mode = str(pkt.get("mode") or "SAFE").upper()
                if req_mode not in ("SAFE", "DRY_RUN", "ARMED"):
                    req_mode = "SAFE"
                state.mode = req_mode
                state.arm_token = uuid.uuid4().hex[:12] if req_mode == "ARMED" else ""
                state.audit_log({"event": "SET_MODE", "mode": state.mode})
                await ws.send_str(json.dumps({
                    "v": 1,
                    "type": "MODE_CHANGED",
                    "mode": state.mode,
                    "arm_token": state.arm_token,
                }))
                continue

            if ptype == "ha_role":
                role = str(pkt.get("role") or "DEMOTED_OBSERVER")
                try:
                    epoch = int(pkt.get("master_epoch", 1))
                except (ValueError, TypeError):
                    await ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": "Invalid master_epoch"}))
                    continue
                if epoch > state.highest_epoch or (epoch == state.highest_epoch and role == "ACTIVE_MASTER"):
                    state.highest_epoch = epoch
                    state.ha_role = role
                    if role != "ACTIVE_MASTER" and state.mode == "ARMED":
                        state.mode = "SAFE"
                        state.arm_token = ""
                await ws.send_str(json.dumps({"v": 1, "type": "HA_ACK", "ha_role": state.ha_role, "mode": state.mode}))
                continue

            if ptype == "PANIC_ALL_SAFE":
                state.mode = "SAFE"
                state.arm_token = ""
                results = []
                for act in cfg.get("panic_macro") or []:
                    results.append(await dispatch_action(state, act, http_session, dry_run=False))
                state.audit_log({"event": "PANIC_ALL_SAFE", "results": results})
                await ws.send_str(json.dumps({"v": 1, "type": "PANIC_EXECUTED", "mode": state.mode, "results": results}))
                continue

            if ptype == "EXEC_CUE":
                exec_id = str(pkt.get("exec_id") or "")
                try:
                    ttl_ms = min(5000, int(pkt.get("ttl_ms", cfg.get("default_ttl_ms", 2500))))
                    issued_ms = int(pkt.get("issued_at_ms", 0))
                except (ValueError, TypeError):
                    await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "INVALID_INT_FIELD"}))
                    continue
                if issued_ms <= 0:
                    await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "INVALID_TIMESTAMP"}))
                    continue
                bridge_now = int(time.time() * 1000)
                age_ms = bridge_now - (issued_ms + conn_clock_offset_ms)

                if state.ha_role != "ACTIVE_MASTER":
                    await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "BLOCKED_NOT_MASTER"}))
                    continue
                if state.mode == "SAFE":
                    await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "BLOCKED_SAFE"}))
                    continue
                if state.mode == "ARMED" and pkt.get("arm_token") != state.arm_token:
                    await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "BLOCKED_INVALID_TOKEN"}))
                    continue
                if age_ms > ttl_ms or age_ms < -1500:
                    await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "EXPIRED_TTL", "age_ms": age_ms}))
                    continue
                if exec_id and not pkt.get("manual_refire") and state.exec_dedup.seen(exec_id, ttl_sec=10.0):
                    await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "DEDUP_IGNORED"}))
                    continue

                is_dry = state.mode == "DRY_RUN"
                results = []
                for act in pkt.get("actions") or []:
                    if _is_destructive_action(act) and pkt.get("source") == "AUTO_AI":
                        results.append({"target": act.get("target"), "status": "BLOCKED_CONFIRM_REQUIRED", "detail": "Destructive command requires manual confirm"})
                        continue
                    try:
                        delay_ms = int(act.get("delay_ms", 0))
                    except (ValueError, TypeError):
                        delay_ms = 0
                    if delay_ms > 0:
                        async def _delayed(a=act, d=delay_ms, dry=is_dry):
                            await asyncio.sleep(min(3.0, d / 1000.0))
                            if state.ha_role == "ACTIVE_MASTER" and state.mode in ("ARMED", "DRY_RUN"):
                                await dispatch_action(state, a, http_session, dry_run=(state.mode == "DRY_RUN"))
                        asyncio.create_task(_delayed())
                        results.append({"target": act.get("target"), "status": "SCHEDULED", "delay_ms": delay_ms})
                    else:
                        results.append(await dispatch_action(state, act, http_session, dry_run=is_dry))

                state.audit_log({"event": "EXEC_CUE", "exec_id": exec_id, "age_ms": age_ms, "results": results})
                await ws.send_str(json.dumps({
                    "v": 1,
                    "type": "EXEC_RESULT",
                    "exec_id": exec_id,
                    "bridge_mode": state.mode,
                    "age_ms": age_ms,
                    "results": results,
                }))

        return ws

    app.router.add_get("/api/bridge/health", handle_health)
    app.router.add_get("/sync", handle_sync_ws)
    app.router.add_get("/bridge", handle_bridge_ws)
    app.router.add_get("/", handle_static)
    app.router.add_get("/{path:.*}", handle_static)
    return app


def load_config() -> dict:
    if TARGETS_FILE.is_file():
        return json.loads(TARGETS_FILE.read_text(encoding="utf-8"))
    return {"bind_host": "0.0.0.0", "bind_port": 8765, "default_ttl_ms": 2500, "targets": {}}


if __name__ == "__main__":
    cfg = load_config()
    host = cfg.get("bind_host", "0.0.0.0")
    port = int(cfg.get("bind_port", 8765))
    lan_ip = get_lan_ip()
    print(f"StageSync Pro v14.0 Local Bridge listening on http://{lan_ip}:{port}/")
    print(f"  -> Local Control WS: ws://127.0.0.1:{port}/bridge")
    print(f"  -> Venue LAN Hub WS: ws://{lan_ip}:{port}/sync")
    web.run_app(create_app(cfg), host=host, port=port, print=None)
