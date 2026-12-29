"""
StageSync Pro v14.1 — Local Studio Bridge & LAN Sync Hub
Runs on 0.0.0.0:8765 (configurable via targets.json).
Provides:
  1. Strict Allowlisted Static PWA Mirror (GET /) over venue LAN.
  2. Hardened LAN WebSocket Room Hub (/sync) with Origin check, topic scoping, and bounded caps.
  3. Local Show-Control & Audio Bridge (/bridge) with 7 safety interlocks, mandatory AUTH token,
     real hardware protocol adapters (Resolume OSC/REST, GrandMA3/MagicQ/QLC+/Onyx, Soundcraft Ui WS,
     Behringer X32/XR18 OSC, Yamaha SCP TCP, Companion v3 HTTP, OBS v5 WS, vMix HTTP, Local Audio).
"""

import asyncio
import base64
import hashlib
import hmac
import json
import os
import secrets
import socket
import struct
import threading
import time
import uuid
from collections import OrderedDict
from pathlib import Path

import aiohttp
from aiohttp import ClientTimeout, WSMsgType, web

try:
    from pythonosc.udp_client import SimpleUDPClient
except ImportError:
    SimpleUDPClient = None

try:
    import sounddevice as sd
    import soundfile as sf
    import numpy as np
    HAS_LOCAL_AUDIO = True
except ImportError:
    sd = sf = np = None
    HAS_LOCAL_AUDIO = False

try:
    import vosk
    HAS_VOSK = True
except ImportError:
    vosk = None
    HAS_VOSK = False

try:
    import mido
    HAS_MIDO = True
except ImportError:
    mido = None
    HAS_MIDO = False

BRIDGE_DIR = Path(__file__).resolve().parent
PROJECT_DIR = BRIDGE_DIR.parent
LOGS_DIR = BRIDGE_DIR / "logs"
TARGETS_FILE = BRIDGE_DIR / "targets.json"

STATIC_ALLOWLIST = {
    "index.html",
    "manifest.json",
    "sw.js",
    "version.json",
    "qrcode.min.js",
    "paho-mqtt.min.js",
}

DESTRUCTIVE_KEYWORDS = (
    "disconnectall",
    "clear_all",
    "stop_stream",
    "stopstream",
    "stop_record",
    "stoprecord",
    "load_show",
    "mute_master",
    "m.mute",
    "/main/st/mix/on",
    "fade_stop_all",
    "blackout",
    "shutdown",
    "off sequence",
)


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


class LocalAudioEngine:
    def __init__(self, base_dir: Path):
        self.base_dir = base_dir.resolve()
        self.volume = 1.0
        self.playing = False
        self._lock = threading.Lock()
        self._stream = None
        self._data = None
        self._pos = 0

    def _safe_track(self, rel_path: str) -> Path:
        p = (self.base_dir / rel_path).resolve()
        if not p.is_relative_to(self.base_dir) or not p.is_file():
            raise FileNotFoundError(f"Track not found inside {self.base_dir}: {rel_path}")
        return p

    def play(self, track: str, gain: float = 1.0) -> str:
        if not HAS_LOCAL_AUDIO:
            raise RuntimeError("UNAVAILABLE_DEPENDENCY: install sounddevice, soundfile, numpy")
        fp = self._safe_track(track)
        data, sr = sf.read(str(fp), dtype="float32", always_2d=True)
        self.stop()
        with self._lock:
            self._data = data
            self._pos = 0
            self.volume = max(0.0, min(1.5, float(gain)))
            self.playing = True

        def _cb(outdata, frames, time_info, status):
            with self._lock:
                if not self.playing or self._data is None:
                    outdata.fill(0)
                    raise sd.CallbackStop()
                end = min(len(self._data), self._pos + frames)
                chunk = self._data[self._pos:end] * self.volume
                outdata[:len(chunk)] = chunk
                if len(chunk) < frames:
                    outdata[len(chunk):] = 0
                    self.playing = False
                    raise sd.CallbackStop()
                self._pos = end

        self._stream = sd.OutputStream(samplerate=sr, channels=data.shape[1], callback=_cb)
        self._stream.start()
        return f"PLAYING {fp.name} ({sr}Hz)"

    def stop(self) -> str:
        with self._lock:
            self.playing = False
            st = self._stream
            self._stream = None
        if st is not None:
            try:
                st.stop()
                st.close()
            except Exception:
                pass
        return "STOPPED"

    async def fade_stop_all(self, fade_ms: int = 800) -> str:
        if not HAS_LOCAL_AUDIO:
            raise RuntimeError("UNAVAILABLE_DEPENDENCY: install sounddevice, soundfile, numpy")
        steps = max(4, min(40, fade_ms // 40))
        start_vol = self.volume
        for i in range(steps):
            with self._lock:
                if not self.playing:
                    break
                self.volume = max(0.0, start_vol * (1.0 - (i + 1) / steps))
            await asyncio.sleep(max(0.01, (fade_ms / 1000.0) / steps))
        return self.stop()


class StudioBridgeState:
    def __init__(self, cfg: dict):
        self.cfg = cfg
        self.mode = "SAFE"  # Always boots SAFE!
        self.arm_token = ""
        self.ha_role = "ACTIVE_MASTER"
        self.master_id = ""
        self.highest_epoch = 1
        self.exec_dedup = BoundedLRU(5000)
        self.fired_hw_cues: set[str] = set()
        self.show_run_id = f"run_{int(time.time())}"
        self.last_action_ts: dict[str, float] = {}
        self.resolume_cache: dict = {"deck": "", "connected_cols": set(), "last_ok": False}
        self.udp_clients: dict[tuple[str, int], object] = {}
        self.bridge_clients: set[web.WebSocketResponse] = set()
        self.stt_active = False
        self.stt_thread = None

        audio_dir = Path(((cfg.get("targets") or {}).get("tracks_local") or {}).get("base_dir") or cfg.get("local_audio_dir") or (PROJECT_DIR / "audio_tracks"))
        self.audio_engine = LocalAudioEngine(audio_dir)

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


def send_osc_udp(state: StudioBridgeState, host: str, port: int, address: str, args: list):
    key = (host, int(port))
    if SimpleUDPClient is not None:
        client = state.udp_clients.get(key)
        if client is None:
            client = SimpleUDPClient(host, int(port))
            state.udp_clients[key] = client
        val = args[0] if len(args) == 1 else args
        client.send_message(address, val)
    else:
        pkt = build_osc_packet(address, args)
        sock = state.udp_clients.get(("raw", host, int(port)))
        if sock is None:
            sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            sock.setblocking(False)
            state.udp_clients[("raw", host, int(port))] = sock
        sock.sendto(pkt, (host, int(port)))


async def send_soundcraft_ui(http_session: aiohttp.ClientSession, host: str, port: int, cmds: list[str]) -> str:
    base_http = f"http://{host}:{port}"
    ws_url = f"ws://{host}:{port}/"
    try:
        async with http_session.get(f"{base_http}/socket.io/1/", timeout=ClientTimeout(total=1.5)) as r:
            if r.status == 200:
                txt = (await r.text()).strip()
                sid = txt.split(":")[0]
                if sid:
                    ws_url = f"ws://{host}:{port}/socket.io/1/websocket/{sid}"
    except Exception:
        pass
    async with http_session.ws_connect(ws_url, timeout=ClientTimeout(total=2.0)) as sws:
        for c in cmds:
            await sws.send_str(c)
        await asyncio.sleep(0.08)
    return " -> ".join(cmds)


async def send_yamaha_scp(host: str, port: int, line: str) -> str:
    reader, writer = await asyncio.wait_for(asyncio.open_connection(host, int(port)), timeout=1.5)
    try:
        writer.write((line.rstrip("\r\n") + "\n").encode("ascii"))
        await writer.drain()
        resp = await asyncio.wait_for(reader.readline(), timeout=1.5)
        resp_s = resp.decode("ascii", errors="replace").strip()
        if resp_s.startswith("ERROR"):
            raise RuntimeError(f"Yamaha SCP {resp_s}")
        return f"TCP {host}:{port} {line} -> {resp_s or 'SENT'}"
    finally:
        writer.close()
        try:
            await writer.wait_closed()
        except Exception:
            pass


async def send_obs_v5(http_session: aiohttp.ClientSession, host: str, port: int, password: str, req_type: str, req_data: dict) -> str:
    ws_url = f"ws://{host}:{port}"
    async with http_session.ws_connect(ws_url, timeout=ClientTimeout(total=2.5)) as ows:
        hello_raw = await asyncio.wait_for(ows.receive_str(), timeout=1.5)
        hello = json.loads(hello_raw)
        if hello.get("op") != 0:
            raise RuntimeError(f"Unexpected OBS Hello: {hello}")
        auth_info = (hello.get("d") or {}).get("authentication")
        ident_d = {"rpcVersion": 1}
        if auth_info:
            secret = base64.b64encode(hashlib.sha256((password + auth_info["salt"]).encode("utf-8")).digest()).decode("ascii")
            auth_str = base64.b64encode(hashlib.sha256((secret + auth_info["challenge"]).encode("utf-8")).digest()).decode("ascii")
            ident_d["authentication"] = auth_str
        await ows.send_str(json.dumps({"op": 1, "d": ident_d}))
        ident_resp = json.loads(await asyncio.wait_for(ows.receive_str(), timeout=1.5))
        if ident_resp.get("op") != 2:
            raise RuntimeError(f"OBS Identify failed: {ident_resp}")

        req_id = uuid.uuid4().hex[:10]
        await ows.send_str(json.dumps({
            "op": 6,
            "d": {"requestType": req_type, "requestId": req_id, "requestData": req_data or {}},
        }))
        for _ in range(5):
            frame = json.loads(await asyncio.wait_for(ows.receive_str(), timeout=2.0))
            if frame.get("op") == 7 and (frame.get("d") or {}).get("requestId") == req_id:
                st = (frame.get("d") or {}).get("requestStatus") or {}
                if not st.get("result"):
                    raise RuntimeError(f"OBS Error {st.get('code')}: {st.get('comment')}")
                return f"OBS {req_type} OK"
        raise RuntimeError("OBS RequestResponse timeout")


async def refresh_resolume_cache(state: StudioBridgeState, tcfg: dict, http_session: aiohttp.ClientSession):
    host = tcfg.get("host", "127.0.0.1")
    rest_port = int(tcfg.get("rest_port", 8080))
    try:
        async with http_session.get(f"http://{host}:{rest_port}/api/v1/composition", timeout=ClientTimeout(total=0.8)) as r:
            if r.status == 200:
                comp = await r.json()
                deck_name = ((comp.get("decks") or [{}])[0].get("name") or {}).get("value", "")
                for d in comp.get("decks") or []:
                    if (d.get("selected") or {}).get("value"):
                        deck_name = (d.get("name") or {}).get("value", deck_name)
                cols = set()
                for idx, c in enumerate(comp.get("columns") or [], start=1):
                    if (c.get("connected") or {}).get("value") in ("Connected", True):
                        cols.add(idx)
                state.resolume_cache = {"deck": deck_name, "connected_cols": cols, "last_ok": True}
    except Exception:
        state.resolume_cache["last_ok"] = False


async def dispatch_action(state: StudioBridgeState, action: dict, http_session: aiohttp.ClientSession, dry_run: bool) -> dict:
    t0 = time.monotonic()
    target_key = str(action.get("target") or "")
    cmd = str(action.get("cmd") or "").strip()
    params = action.get("params") or {}
    targets = state.cfg.get("targets") or {}
    tcfg = targets.get(target_key)

    if not tcfg:
        alias_map = {
            "RESOLUME": "resolume_main",
            "LIGHT": "lights_foh",
            "MIXER": "mixer_foh",
            "COMPANION": "companion",
            "TRACK": "tracks_local",
            "OBS": "obs_stream",
            "VMIX": "vmix_main",
        }
        mapped = alias_map.get(target_key.upper())
        if mapped:
            tcfg = targets.get(mapped)
            target_key = mapped

    if not tcfg:
        return {"target": target_key, "status": "ERROR", "detail": f"Unknown target {target_key}", "latency_ms": 0}

    # Per-target minimum interval rate limit (50ms)
    now_mono = time.monotonic()
    last_ts = state.last_action_ts.get(target_key, 0.0)
    if not dry_run and (now_mono - last_ts) < 0.05:
        await asyncio.sleep(0.05 - (now_mono - last_ts))
    state.last_action_ts[target_key] = time.monotonic()

    ttype = str(tcfg.get("type") or "").lower()
    host = tcfg.get("host", "127.0.0.1")
    wire_desc = f"{ttype}:{cmd}"

    try:
        if ttype == "resolume":
            osc_port = int(tcfg.get("osc_port", 7000))
            rest_port = int(tcfg.get("rest_port", 8080))
            if cmd == "column_connect":
                col = int(params.get("column", 1))
                if params.get("expectedDeck") or not params.get("allowRetrigger", False):
                    await refresh_resolume_cache(state, tcfg, http_session)
                exp_deck = params.get("expectedDeck")
                if exp_deck and state.resolume_cache.get("deck") and state.resolume_cache["deck"] != exp_deck:
                    return {"target": target_key, "status": "BLOCKED_WRONG_DECK", "detail": f"Deck {state.resolume_cache['deck']} != {exp_deck}", "latency_ms": 1}
                if not params.get("allowRetrigger", False) and col in state.resolume_cache.get("connected_cols", set()):
                    return {"target": target_key, "status": "SKIPPED_ALREADY_ACTIVE", "detail": f"Col {col} already connected", "latency_ms": 1}
                addr = f"/composition/columns/{col}/connect"
                wire_desc = f"OSC {host}:{osc_port} {addr} 1"
                if not dry_run:
                    if params.get("transport") == "rest":
                        async with http_session.post(f"http://{host}:{rest_port}/api/v1/composition/columns/{col}/connect", timeout=ClientTimeout(total=1.5)) as r:
                            if r.status >= 400:
                                raise RuntimeError(f"Resolume REST HTTP {r.status}")
                    else:
                        send_osc_udp(state, host, osc_port, addr, [1])
            elif cmd == "clip_connect":
                layer = int(params.get("layer", 1))
                clip = int(params.get("clip", 1))
                addr = f"/composition/layers/{layer}/clips/{clip}/connect"
                wire_desc = f"OSC {host}:{osc_port} {addr} 1"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, [1])
            elif cmd == "tempo_bpm":
                norm = normalize_resolume_bpm(float(params.get("bpm", 120.0)))
                addr = "/composition/tempocontroller/tempo"
                wire_desc = f"OSC {host}:{osc_port} {addr} {norm:.4f}"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, [norm])
            elif cmd == "raw_osc":
                addr = str(params.get("address") or "")
                if not addr.startswith("/"):
                    raise ValueError("Invalid OSC address")
                wire_desc = f"OSC {host}:{osc_port} {addr}"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, params.get("args", [1]))
            else:
                addr = cmd if cmd.startswith("/") else f"/composition/columns/{int(params.get('column', 1))}/connect"
                wire_desc = f"OSC {host}:{osc_port} {addr} 1"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, [1])

        elif ttype in ("grandma3", "magicq", "qlc", "onyx", "osc_lighting"):
            osc_port = int(tcfg.get("osc_port", 8000))
            if cmd == "raw_osc" or cmd.startswith("/"):
                addr = str(params.get("address") or cmd)
                args = params.get("args") or [1]
                if ttype == "grandma3" and addr == "/cmd":
                    txt = str(params.get("text") or "").strip()
                    if not txt:
                        return {"target": target_key, "status": "ERROR", "detail": "Empty /cmd text", "latency_ms": 0}
                    args = [txt]
                wire_desc = f"OSC {host}:{osc_port} {addr} {args}"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, args)
            elif ttype == "grandma3":
                wire_desc = f"OSC {host}:{osc_port} /cmd '{cmd}'"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, "/cmd", [cmd])
            else:
                wire_desc = f"OSC {host}:{osc_port} {cmd}"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, cmd if cmd.startswith("/") else f"/{cmd}", [1])

        elif ttype in ("soundcraft_ui", "x32", "xr18", "x32_xr18", "yamaha_scp"):
            if cmd == "channel_mute":
                ch = int(params.get("channel", 1))
                mute = bool(params.get("mute", False))
                if ttype == "soundcraft_ui":
                    ch0 = max(0, ch - 1)
                    sc_cmd = f"3:::SETD^i.{ch0}.mute^{1 if mute else 0}"
                    wire_desc = f"WS {host} {sc_cmd}"
                    if not dry_run:
                        await send_soundcraft_ui(http_session, host, int(tcfg.get("port", 80)), [sc_cmd])
                elif ttype in ("x32", "xr18", "x32_xr18"):
                    osc_port = int(tcfg.get("osc_port", 10024 if ttype == "xr18" else 10023))
                    addr = f"/ch/{ch:02d}/mix/on"
                    val = 0 if mute else 1
                    wire_desc = f"OSC {host}:{osc_port} {addr} {val}"
                    if not dry_run:
                        send_osc_udp(state, host, osc_port, addr, [val])
                elif ttype == "yamaha_scp":
                    ch0 = max(0, ch - 1)
                    scp_line = f"set MIXER:Current/InCh/Fader/On {ch0} 0 {0 if mute else 1}"
                    wire_desc = f"TCP {host}:{tcfg.get('port', 49280)} {scp_line}"
                    if not dry_run:
                        wire_desc = await send_yamaha_scp(host, int(tcfg.get("port", 49280)), scp_line)
            elif cmd == "mute_master" and ttype == "soundcraft_ui":
                sc_cmd = f"3:::SETD^m.mute^{1 if params.get('mute', True) else 0}"
                wire_desc = f"WS {host} {sc_cmd}"
                if not dry_run:
                    await send_soundcraft_ui(http_session, host, int(tcfg.get("port", 80)), [sc_cmd])
            elif cmd == "scene_recall" and ttype == "yamaha_scp":
                scene = str(params.get("scene", "001"))
                scp_line = f"ssrecall_ex {scene}"
                wire_desc = f"TCP {host}:{tcfg.get('port', 49280)} {scp_line}"
                if not dry_run:
                    wire_desc = await send_yamaha_scp(host, int(tcfg.get("port", 49280)), scp_line)
            elif cmd.startswith("/") and ttype in ("x32", "xr18", "x32_xr18"):
                osc_port = int(tcfg.get("osc_port", 10024 if ttype == "xr18" else 10023))
                wire_desc = f"OSC {host}:{osc_port} {cmd}"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, cmd, params.get("args", [1]))
            else:
                return {"target": target_key, "status": "UNSUPPORTED_CMD", "detail": f"{ttype} does not support cmd={cmd}", "latency_ms": 0}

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
                        txt = await r.text()
                        if r.status >= 400:
                            raise RuntimeError(f"Companion HTTP {r.status}: {txt[:120]}")
            else:
                fn = str(params.get("function", "Fade"))
                inp = str(params.get("input", "1"))
                q = {"Function": fn, "Input": inp}
                if "value" in params:
                    q["Value"] = str(params["value"])
                if "duration" in params:
                    q["Duration"] = str(params["duration"])
                url = f"http://{host}:{http_port}/api/"
                wire_desc = f"GET {url} {q}"
                if not dry_run:
                    async with http_session.get(url, params=q, timeout=ClientTimeout(total=2.0)) as r:
                        txt = await r.text()
                        if r.status >= 400:
                            raise RuntimeError(f"vMix HTTP {r.status}: {txt[:120]}")

        elif ttype == "obs_v5":
            obs_port = int(tcfg.get("port", 4455))
            obs_pw = str(tcfg.get("password") or "")
            req_map = {
                "scene": ("SetCurrentProgramScene", {"sceneName": str(params.get("sceneName") or params.get("scene") or "Scene")}),
                "start_stream": ("StartStream", {}),
                "stop_stream": ("StopStream", {}),
                "start_record": ("StartRecord", {}),
                "stop_record": ("StopRecord", {}),
                "transition": ("TriggerStudioModeTransition", {}),
                "mute": ("SetInputMute", {"inputName": str(params.get("inputName") or "Mic/Aux"), "inputMuted": bool(params.get("mute", True))}),
            }
            if cmd in req_map:
                rtype, rdata = req_map[cmd]
            else:
                rtype = str(params.get("requestType") or cmd)
                rdata = params.get("requestData") or {}
            wire_desc = f"OBS_WS {host}:{obs_port} {rtype}"
            if not dry_run:
                wire_desc = await send_obs_v5(http_session, host, obs_port, obs_pw, rtype, rdata)

        elif ttype == "local_audio":
            if not HAS_LOCAL_AUDIO:
                if dry_run:
                    return {"target": target_key, "status": "DRY_RUN_OK", "detail": f"LOCAL_AUDIO {cmd} (deps missing on host)", "latency_ms": 0}
                return {"target": target_key, "status": "UNAVAILABLE_DEPENDENCY", "detail": "Install sounddevice, soundfile, numpy", "latency_ms": 0}
            if cmd == "fade_stop_all":
                wire_desc = f"LOCAL_AUDIO fade_stop_all ({params.get('fade_ms', 800)}ms)"
                if not dry_run:
                    wire_desc = await state.audio_engine.fade_stop_all(int(params.get("fade_ms", 800)))
            elif cmd == "play":
                trk = str(params.get("track") or "")
                wire_desc = f"LOCAL_AUDIO play {trk}"
                if not dry_run:
                    wire_desc = state.audio_engine.play(trk, float(params.get("gain", 1.0)))
            elif cmd == "stop":
                wire_desc = "LOCAL_AUDIO stop"
                if not dry_run:
                    wire_desc = state.audio_engine.stop()
            else:
                return {"target": target_key, "status": "UNSUPPORTED_CMD", "detail": f"local_audio unknown cmd={cmd}", "latency_ms": 0}

        elif ttype in ("midi", "msc"):
            if not HAS_MIDO:
                if dry_run:
                    return {"target": target_key, "status": "DRY_RUN_OK", "detail": f"MIDI {cmd} (mido not installed)", "latency_ms": 0}
                return {"target": target_key, "status": "UNAVAILABLE_DEPENDENCY", "detail": "Install mido + python-rtmidi", "latency_ms": 0}
            port_name = tcfg.get("port_name")
            if not dry_run:
                with mido.open_output(port_name) as outp:
                    if cmd == "msc_go":
                        cue_num = str(params.get("cue", "1")).encode("ascii", errors="ignore")
                        data_bytes = [0x7F, int(params.get("device_id", 0x7F)), 0x02, 0x01, 0x01] + list(cue_num)
                        outp.send(mido.Message("sysex", data=data_bytes))
                    else:
                        ch = max(0, min(15, int(params.get("channel", 1)) - 1))
                        note = max(0, min(127, int(params.get("note", 60))))
                        vel = max(0, min(127, int(params.get("velocity", 100))))
                        outp.send(mido.Message("note_on", channel=ch, note=note, velocity=vel))
            wire_desc = f"MIDI {port_name or 'default'} {cmd} {params}"

        else:
            return {
                "target": target_key,
                "status": "UNSUPPORTED_TARGET_TYPE",
                "detail": f"No adapter for type={ttype}",
                "latency_ms": 0,
            }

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


async def precheck_targets(state: StudioBridgeState, http_session: aiohttp.ClientSession) -> dict:
    targets = state.cfg.get("targets") or {}

    async def _check_one(k: str, tcfg: dict):
        ttype = str(tcfg.get("type") or "").lower()
        host = tcfg.get("host", "127.0.0.1")
        if ttype == "local_audio":
            return k, {"ok": HAS_LOCAL_AUDIO, "detail": "Ready" if HAS_LOCAL_AUDIO else "Missing sounddevice/soundfile"}
        if ttype in ("companion_v3", "vmix", "resolume"):
            port = int(tcfg.get("http_port", tcfg.get("rest_port", tcfg.get("port", 80))))
            try:
                async with http_session.get(f"http://{host}:{port}/", timeout=ClientTimeout(total=0.8)) as r:
                    return k, {"ok": r.status < 500, "detail": f"HTTP {r.status}"}
            except Exception as e:
                return k, {"ok": False, "detail": str(e)[:60]}
        if ttype in ("obs_v5", "yamaha_scp", "soundcraft_ui"):
            port = int(tcfg.get("port", 4455 if ttype == "obs_v5" else (49280 if ttype == "yamaha_scp" else 80)))
            try:
                _, writer = await asyncio.wait_for(asyncio.open_connection(host, port), timeout=0.8)
                writer.close()
                try:
                    await writer.wait_closed()
                except Exception:
                    pass
                return k, {"ok": True, "detail": f"TCP {host}:{port} reachable"}
            except Exception as e:
                return k, {"ok": False, "detail": str(e)[:60]}
        return k, {"ok": True, "detail": f"UDP {host}:{tcfg.get('osc_port', 8000)} configured"}

    pairs = await asyncio.gather(*(_check_one(k, tcfg) for k, tcfg in targets.items()))
    return dict(pairs)


def _is_origin_allowed(request: web.Request, cfg: dict) -> bool:
    origin = request.headers.get("Origin")
    if not origin:
        return True  # Non-browser CLI/test requests (still require auth_token on /bridge!)
    port = int(cfg.get("bind_port", 8765))
    lan_ip = get_lan_ip()
    allowed = set(cfg.get("allowed_origins") or []) | {
        f"http://127.0.0.1:{port}",
        f"http://localhost:{port}",
        f"http://{lan_ip}:{port}",
        "https://kap1001z15-lab.github.io",
    }
    norm = origin.rstrip("/")
    for a in allowed:
        a_norm = str(a).rstrip("/")
        if norm == a_norm or (a_norm in ("http://127.0.0.1", "http://localhost") and norm.startswith(a_norm + ":")):
            return True
    return False


def create_app(cfg: dict) -> web.Application:
    state = StudioBridgeState(cfg)
    app = web.Application()

    async def on_startup(app_inst):
        app_inst["http_session"] = aiohttp.ClientSession()

    async def on_cleanup(app_inst):
        state.audio_engine.stop()
        await app_inst["http_session"].close()

    app.on_startup.append(on_startup)
    app.on_cleanup.append(on_cleanup)

    async def handle_health(request):
        if not _is_origin_allowed(request, cfg):
            raise web.HTTPForbidden(text="Origin not allowed")
        origin = request.headers.get("Origin")
        headers = {"Access-Control-Allow-Origin": origin} if origin else {}
        return web.json_response({
            "ok": True,
            "version": "14.1",
            "lan_ip": get_lan_ip(),
            "port": cfg.get("bind_port", 8765),
            "mode": state.mode,
            "ha_role": state.ha_role,
            "highest_epoch": state.highest_epoch,
            "targets": list((cfg.get("targets") or {}).keys()),
        }, headers=headers)

    async def handle_static(request):
        rel = (request.match_info.get("path", "") or "index.html").lstrip("/")
        parts = Path(rel).parts
        if any(p.startswith(".") for p in parts):
            raise web.HTTPNotFound()
        is_allowed_icon = len(parts) == 2 and parts[0] == "icons" and parts[1].endswith(".png")
        if rel not in STATIC_ALLOWLIST and not is_allowed_icon:
            raise web.HTTPNotFound()
        project_root = PROJECT_DIR.resolve()
        safe_path = (project_root / rel).resolve()
        if not safe_path.is_relative_to(project_root) or not safe_path.is_file():
            raise web.HTTPNotFound()
        return web.FileResponse(safe_path)

    async def handle_sync_ws(request):
        if not _is_origin_allowed(request, cfg):
            raise web.HTTPForbidden(text="Origin not allowed")
        ws = web.WebSocketResponse(heartbeat=25.0, max_msg_size=512 * 1024)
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
                room_hash = str(pkt.get("room_hash") or joined_room or "")
                if not room_hash:
                    continue

                if room_hash not in state.rooms and len(state.rooms) >= 32:
                    await ws.send_str(json.dumps({"type": "error", "detail": "ROOM_CAP_REACHED"}))
                    continue

                room = state.rooms.setdefault(room_hash, {"retained": {}, "clients": set(), "room_token": ""})

                if ptype == "join":
                    if len(room["clients"]) >= 64:
                        await ws.send_str(json.dumps({"type": "error", "detail": "CLIENT_CAP_REACHED"}))
                        continue
                    req_tok = str(pkt.get("room_token") or "").strip()
                    existing_tok = str(room.get("room_token") or "")
                    if existing_tok:
                        if not req_tok or not hmac.compare_digest(req_tok, existing_tok):
                            await ws.send_str(json.dumps({"type": "error", "detail": "INVALID_ROOM_TOKEN"}))
                            continue
                    elif req_tok:
                        room["room_token"] = req_tok
                    joined_room = room_hash
                    joined_cid = str(pkt.get("cid") or uuid.uuid4().hex[:8])
                    room["clients"].add((ws, joined_cid))
                    for topic, payload in list(room["retained"].items()):
                        await ws.send_str(json.dumps({"type": "msg", "topic": topic, "payload": payload, "retained": True}))
                    continue

                if ptype == "pub":
                    if not joined_room or room_hash != joined_room:
                        continue
                    topic = str(pkt.get("topic") or "")
                    if not topic.startswith(f"{joined_room}/"):
                        continue
                    payload = pkt.get("payload")
                    retain = bool(pkt.get("retain", False))
                    msg_id = pkt.get("msg_id")
                    if msg_id and state.msg_dedup.seen(str(msg_id), ttl_sec=120.0):
                        continue

                    if retain:
                        if payload is None or payload == "":
                            room["retained"].pop(topic, None)
                        else:
                            if len(room["retained"]) < 128 or topic in room["retained"]:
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
                if not room["clients"]:
                    state.rooms.pop(joined_room, None)
        return ws

    def _is_destructive_action(act: dict) -> bool:
        params = act.get("params") or {}
        haystack = " ".join([
            str(act.get("cmd") or ""),
            str(params.get("address") or ""),
            str(params.get("text") or ""),
            str(params.get("function") or ""),
            str(params.get("requestType") or ""),
        ]).lower().replace("-", "_")
        return any(k in haystack for k in DESTRUCTIVE_KEYWORDS)

    async def handle_bridge_ws(request):
        if not _is_origin_allowed(request, cfg):
            raise web.HTTPForbidden(text="Origin not allowed")

        expected_tok = str(cfg.get("auth_token") or "")
        bearer = ""
        auth_hdr = request.headers.get("Authorization", "")
        if auth_hdr.startswith("Bearer "):
            bearer = auth_hdr[7:].strip()
        req_tok = bearer or str(request.query.get("token") or "")
        authed = bool(expected_tok and req_tok and hmac.compare_digest(req_tok, expected_tok))

        ws = web.WebSocketResponse(heartbeat=20.0, max_msg_size=256 * 1024)
        await ws.prepare(request)
        state.bridge_clients.add(ws)
        http_session = app["http_session"]
        conn_clock_offset_ms = 0

        try:
            await ws.send_str(json.dumps({
                "v": 1,
                "type": "HELLO_ACK",
                "version": "14.1",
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
                    authed = bool(expected_tok and tok and hmac.compare_digest(tok, expected_tok))
                    await ws.send_str(json.dumps({"v": 1, "type": "AUTH_RESULT", "authed": authed}))
                    continue

                if not authed and ptype in ("SET_MODE", "PANIC_ALL_SAFE", "SAFE_MACRO", "EXEC_CUE", "CANCEL_PENDING", "ha_role", "PRECHECK_TARGETS", "START_STT", "STOP_STT"):
                    await ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": "UNAUTHORIZED_BRIDGE_TOKEN"}))
                    continue

                if ptype == "PING":
                    try:
                        client_ms = int(pkt.get("client_ms", 0))
                    except (ValueError, TypeError):
                        client_ms = 0
                    bridge_ms = int(time.time() * 1000)
                    if client_ms > 0:
                        raw_off = bridge_ms - client_ms
                        conn_clock_offset_ms = max(-60000, min(60000, raw_off))
                    await ws.send_str(json.dumps({"v": 1, "type": "PONG", "bridge_ms": bridge_ms, "mode": state.mode}))
                    continue

                if ptype == "PRECHECK_TARGETS":
                    rep = await precheck_targets(state, http_session)
                    await ws.send_str(json.dumps({"v": 1, "type": "PRECHECK_RESULT", "targets": rep}))
                    continue

                if ptype == "START_STT":
                    model_dir = Path(cfg.get("vosk_model_dir") or (BRIDGE_DIR / "vosk-model"))
                    if not HAS_VOSK or not HAS_LOCAL_AUDIO:
                        await ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": "STT_UNAVAILABLE: install vosk & sounddevice"}))
                    elif not model_dir.is_dir():
                        await ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": f"STT_MODEL_NOT_FOUND: {model_dir}"}))
                    else:
                        state.stt_active = True
                        loop = asyncio.get_running_loop()

                        def _stt_worker():
                            try:
                                mdl = vosk.Model(str(model_dir))
                                rec = vosk.KaldiRecognizer(mdl, 16000)

                                def _cb(indata, frames, ti, st):
                                    if not state.stt_active:
                                        raise sd.CallbackStop()
                                    if rec.AcceptWaveform(bytes(indata)):
                                        res = json.loads(rec.Result() or "{}").get("text", "").strip()
                                        if res:
                                            asyncio.run_coroutine_threadsafe(ws.send_str(json.dumps({"type": "stt_final", "text": res})), loop)
                                    else:
                                        part = json.loads(rec.PartialResult() or "{}").get("partial", "").strip()
                                        if part:
                                            asyncio.run_coroutine_threadsafe(ws.send_str(json.dumps({"type": "stt_interim", "text": part})), loop)

                                with sd.RawInputStream(samplerate=16000, blocksize=4000, dtype="int16", channels=1, callback=_cb):
                                    while state.stt_active:
                                        time.sleep(0.1)
                            except Exception as exc:
                                asyncio.run_coroutine_threadsafe(ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": f"STT_ERROR: {exc}"})), loop)

                        state.stt_thread = threading.Thread(target=_stt_worker, daemon=True)
                        state.stt_thread.start()
                        await ws.send_str(json.dumps({"v": 1, "type": "STT_STARTED"}))
                    continue

                if ptype == "STOP_STT":
                    state.stt_active = False
                    await ws.send_str(json.dumps({"v": 1, "type": "STT_STOPPED"}))
                    continue

                if ptype == "SET_MODE":
                    req_mode = str(pkt.get("mode") or "SAFE").upper()
                    if req_mode not in ("SAFE", "DRY_RUN", "ARMED"):
                        req_mode = "SAFE"
                    state.mode = req_mode
                    state.arm_token = secrets.token_hex(12) if req_mode == "ARMED" else ""
                    state.audit_log({"event": "SET_MODE", "mode": state.mode})
                    await ws.send_str(json.dumps({
                        "v": 1,
                        "type": "MODE_CHANGED",
                        "mode": state.mode,
                        "arm_token": state.arm_token,
                    }))
                    peer_note = json.dumps({"v": 1, "type": "MODE_CHANGED", "mode": state.mode, "arm_token": ""})
                    for peer in list(state.bridge_clients):
                        if peer is ws:
                            continue
                        try:
                            await peer.send_str(peer_note)
                        except Exception:
                            state.bridge_clients.discard(peer)
                    continue

                if ptype == "ha_role":
                    role = str(pkt.get("role") or "DEMOTED_OBSERVER")
                    mid = str(pkt.get("master_id") or "")
                    try:
                        epoch = int(pkt.get("master_epoch", 1))
                    except (ValueError, TypeError):
                        await ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": "Invalid master_epoch"}))
                        continue
                    can_apply = False
                    if epoch > state.highest_epoch:
                        can_apply = True
                    elif epoch == state.highest_epoch:
                        if role == "ACTIVE_MASTER" and (not state.master_id or state.master_id == mid):
                            can_apply = True
                        elif role != "ACTIVE_MASTER" and mid and mid == state.master_id:
                            can_apply = True
                    if can_apply:
                        state.highest_epoch = epoch
                        state.ha_role = role
                        if role == "ACTIVE_MASTER" and mid:
                            state.master_id = mid
                        if role != "ACTIVE_MASTER" and state.mode == "ARMED":
                            state.mode = "SAFE"
                            state.arm_token = ""
                    await ws.send_str(json.dumps({"v": 1, "type": "HA_ACK", "ha_role": state.ha_role, "mode": state.mode}))
                    continue

                if ptype in ("SAFE_MACRO", "PANIC_ALL_SAFE"):
                    caller_role = str(pkt.get("caller_role") or "").upper()
                    if caller_role not in ("DIRECTOR", "STAGE_MANAGER"):
                        await ws.send_str(json.dumps({
                            "v": 1,
                            "type": "ERROR",
                            "detail": "BLOCKED_ROLE_FORBIDDEN: Safe Macros / PANIC доступны только DIRECTOR и STAGE_MANAGER",
                        }))
                        continue
                    state.mode = "SAFE"
                    state.arm_token = ""
                    safe_macros = cfg.get("safe_macros") or {}
                    scope = pkt.get("targets") or ["light", "sound", "video"]
                    if isinstance(scope, str):
                        scope = [scope]
                    actions_to_run = []
                    for group_name in scope:
                        for act in safe_macros.get(str(group_name).lower()) or []:
                            # Safety invariant: never blindly unmute channel 1 in panic macros
                            if act.get("cmd") == "channel_mute" and (act.get("params") or {}).get("mute") is False:
                                continue
                            actions_to_run.append(act)
                    if not actions_to_run and cfg.get("panic_macro"):
                        for act in cfg.get("panic_macro") or []:
                            if act.get("cmd") == "channel_mute" and (act.get("params") or {}).get("mute") is False:
                                continue
                            actions_to_run.append(act)
                    results = await asyncio.gather(
                        *(dispatch_action(state, act, http_session, dry_run=False) for act in actions_to_run),
                        return_exceptions=True,
                    )
                    clean_res = [r if isinstance(r, dict) else {"status": "ERROR", "detail": str(r)} for r in results]
                    state.audit_log({"event": "SAFE_MACRO", "caller_role": caller_role, "scope": scope, "results": clean_res})
                    panic_pkt = json.dumps({"v": 1, "type": "PANIC_EXECUTED", "mode": state.mode, "scope": scope, "results": clean_res})
                    for peer in list(state.bridge_clients):
                        try:
                            await peer.send_str(panic_pkt)
                        except Exception:
                            state.bridge_clients.discard(peer)
                    continue

                if ptype == "EXEC_CUE":
                    exec_id = str(pkt.get("exec_id") or "").strip()
                    if not exec_id:
                        await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": "", "status": "INVALID_EXEC_ID"}))
                        continue
                    try:
                        ttl_ms = max(100, min(5000, int(pkt.get("ttl_ms", cfg.get("default_ttl_ms", 2500)))))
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
                    if state.mode == "ARMED" and not hmac.compare_digest(str(pkt.get("arm_token") or ""), state.arm_token):
                        await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "BLOCKED_INVALID_TOKEN"}))
                        continue
                    if age_ms > ttl_ms or age_ms < -1500:
                        await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "EXPIRED_TTL", "age_ms": age_ms}))
                        continue

                    dedup_key = f"{state.mode}:{exec_id}"
                    dedup_ttl = 60.0 if state.mode == "ARMED" else 5.0
                    if not pkt.get("manual_refire") and state.exec_dedup.seen(dedup_key, ttl_sec=dedup_ttl):
                        await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "DEDUP_IGNORED"}))
                        continue

                    is_dry = state.mode == "DRY_RUN"
                    results = []
                    for act in pkt.get("actions") or []:
                        if _is_destructive_action(act) and not (pkt.get("manual_confirm") is True and pkt.get("source") != "AUTO_AI"):
                            results.append({"target": act.get("target"), "status": "BLOCKED_CONFIRM_REQUIRED", "detail": "Destructive command requires manual confirm"})
                            continue
                        try:
                            delay_ms = int(act.get("delay_ms", 0))
                        except (ValueError, TypeError):
                            delay_ms = 0
                        if delay_ms > 0:
                            exp_tok = state.arm_token
                            exp_epoch = state.highest_epoch

                            async def _delayed(a=act, d=delay_ms, etok=exp_tok, eep=exp_epoch):
                                await asyncio.sleep(min(3.0, d / 1000.0))
                                if state.ha_role == "ACTIVE_MASTER" and state.highest_epoch == eep and state.mode in ("ARMED", "DRY_RUN"):
                                    if state.mode == "ARMED" and state.arm_token != etok:
                                        return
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
        finally:
            state.bridge_clients.discard(ws)
        return ws

    app.router.add_get("/api/bridge/health", handle_health)
    app.router.add_get("/sync", handle_sync_ws)
    app.router.add_get("/bridge", handle_bridge_ws)
    app.router.add_get("/", handle_static)
    app.router.add_get("/{path:.*}", handle_static)
    return app


TOKEN_FILE = BRIDGE_DIR / ".bridge_token"


def load_config() -> dict:
    cfg = {"bind_host": "0.0.0.0", "bind_port": 8765, "default_ttl_ms": 2500, "targets": {}}
    if TARGETS_FILE.is_file():
        cfg = json.loads(TARGETS_FILE.read_text(encoding="utf-8"))
    tok = str(cfg.get("auth_token") or "").strip()
    if not tok or tok in ("CHANGE_ME", "stagesync-local-studio-v14"):
        if TOKEN_FILE.is_file():
            tok = TOKEN_FILE.read_text(encoding="utf-8").strip()
        if not tok:
            tok = secrets.token_hex(24)
            try:
                TOKEN_FILE.write_text(tok, encoding="utf-8")
            except Exception:
                pass
        cfg["auth_token"] = tok
    return cfg


if __name__ == "__main__":
    cfg = load_config()
    host = cfg.get("bind_host", "0.0.0.0")
    port = int(cfg.get("bind_port", 8765))
    lan_ip = get_lan_ip()
    print(f"StageSync Pro v14.1 Local Bridge listening on http://{lan_ip}:{port}/")
    print(f"  -> Local Control WS: ws://127.0.0.1:{port}/bridge")
    print(f"  -> Venue LAN Hub WS: ws://{lan_ip}:{port}/sync")
    print(f"  -> Bridge Auth Token (paste into Studio Bridge settings): {cfg['auth_token']}")
    web.run_app(create_app(cfg), host=host, port=port, print=None)
