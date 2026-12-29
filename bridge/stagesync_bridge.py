"""
StageSync Pro v15.0 — Authoritative LAN Sync Hub & Hardened Studio Bridge
Runs on 0.0.0.0:8765 (configurable via targets.json).

Key v15.0 upgrades:
  1. Authoritative LAN Sync (/sync): Snapshot on join/resync + deltas {epoch, seq, ts_server},
     strict epoch fencing, room_token enforcement, clock_ping/clock_pong RTT sync,
     and per-client bounded asyncio.Queue backpressure writer tasks.
  2. Non-blocking I/O: sf.read() & audit_log offloaded via asyncio.to_thread().
  3. SqliteExecDedup (WAL mode) surviving bridge restarts.
  4. Strict AUTO_AI_ALLOWLIST replacing legacy blacklist.
  5. PersistentConnManager (exponential backoff 0.5s -> 15s) for OBS v5, Soundcraft Ui,
     Yamaha SCP, and MIDI.
  6. Pending delay_ms task registry cancelled immediately on SAFE_MACRO / PANIC,
     CANCEL_PENDING (UNDO), or master_epoch change.
  7. Thread-safe Vosk STT model cache + lock eliminating START_STT reload races.
  8. Honest SENT_NO_FEEDBACK status for unidirectional UDP/OSC/Companion actions.
  9. Role-guarded Safe Macros (light / sound / video) forbidding blind mute:false ch1.
"""

import asyncio
import base64
import hashlib
import hmac
import json
import os
import secrets
import socket
import sqlite3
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

try:
    from audio_capture import HAS_SOUNDDEVICE as HAS_SD_CAP, MixerAudioCapture, list_input_devices
except ImportError:
    HAS_SD_CAP = False
    MixerAudioCapture = None
    list_input_devices = lambda: []

try:
    from stt_engine import (
        HAS_FASTER_WHISPER,
        HAS_SHERPA,
        HybridSttSession,
        ModelManager,
        detect_gpu_info,
        get_default_models_dir,
    )
    HAS_HYBRID_STT = True
except ImportError:
    HAS_FASTER_WHISPER = False
    HAS_SHERPA = False
    HybridSttSession = None
    ModelManager = None
    detect_gpu_info = lambda: (0, "CPU")
    get_default_models_dir = lambda: Path(__file__).resolve().parent / "models"
    HAS_HYBRID_STT = False

BRIDGE_DIR = Path(__file__).resolve().parent
PROJECT_DIR = BRIDGE_DIR.parent
LOGS_DIR = BRIDGE_DIR / "logs"
TARGETS_FILE = BRIDGE_DIR / "targets.json"
DEDUP_DB_FILE = BRIDGE_DIR / "exec_dedup.sqlite"
TOKEN_FILE = BRIDGE_DIR / ".bridge_token"

STATIC_ALLOWLIST = {
    "index.html",
    "manifest.json",
    "sw.js",
    "version.json",
    "qrcode.min.js",
    "paho-mqtt.min.js",
}

# Strict allowlist for AUTO_AI commands (replaces legacy DESTRUCTIVE_KEYWORDS blacklist)
AUTO_AI_ALLOWLIST = {
    "column_connect",
    "clip_connect",
    "tempo_bpm",
    "press",
    "scene",
    "transition",
    "play",
    "msc_go",
    "note_on",
}
AUTO_AI_OSC_PREFIXES = (
    "/composition/columns/",
    "/composition/layers/",
    "/composition/tempocontroller/tempo",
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


class SqliteExecDedup:
    """Persistent WAL-backed exec_id deduplication surviving bridge restarts."""

    def __init__(self, db_path: Path):
        self.db_path = db_path
        self._lock = threading.Lock()
        self._init_db()

    def _init_db(self):
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        with self._lock:
            con = sqlite3.connect(str(self.db_path), timeout=5.0)
            try:
                con.execute("PRAGMA journal_mode=WAL;")
                con.execute(
                    "CREATE TABLE IF NOT EXISTS exec_dedup ("
                    "dedup_key TEXT PRIMARY KEY, expires_at REAL NOT NULL)"
                )
                con.commit()
            finally:
                con.close()

    def check_and_record_sync(self, key: str, ttl_sec: float) -> bool:
        """Returns True if key was already seen and not expired; otherwise records it and returns False."""
        now = time.time()
        exp = now + max(1.0, float(ttl_sec))
        with self._lock:
            con = sqlite3.connect(str(self.db_path), timeout=5.0)
            try:
                con.execute("DELETE FROM exec_dedup WHERE expires_at < ?", (now,))
                row = con.execute("SELECT expires_at FROM exec_dedup WHERE dedup_key = ?", (key,)).fetchone()
                if row and row[0] >= now:
                    con.commit()
                    return True
                con.execute(
                    "INSERT OR REPLACE INTO exec_dedup (dedup_key, expires_at) VALUES (?, ?)",
                    (key, exp),
                )
                con.commit()
                return False
            finally:
                con.close()

    async def check_and_record(self, key: str, ttl_sec: float) -> bool:
        return await asyncio.to_thread(self.check_and_record_sync, key, ttl_sec)


class PersistentConnManager:
    """Tracks persistent target connection health with exponential backoff (0.5s -> 15s)."""

    def __init__(self):
        self._state: dict[str, dict] = {}
        self.obs_sessions: dict[str, object] = {}

    def reset_backoff(self, key: str | None = None):
        if key is None:
            for e in self._state.values():
                e["fails"] = 0
                e["next_retry_ts"] = 0.0
        elif key in self._state:
            self._state[key]["fails"] = 0
            self._state[key]["next_retry_ts"] = 0.0

    async def close_all(self):
        for ws in list(self.obs_sessions.values()):
            try:
                await ws.close()
            except Exception:
                pass
        self.obs_sessions.clear()

    def _entry(self, key: str) -> dict:
        if key not in self._state:
            self._state[key] = {"fails": 0, "next_retry_ts": 0.0, "last_ok": False, "last_err": ""}
        return self._state[key]

    def can_attempt(self, key: str) -> bool:
        e = self._entry(key)
        return time.monotonic() >= e["next_retry_ts"]

    def mark_ok(self, key: str):
        e = self._entry(key)
        e["fails"] = 0
        e["next_retry_ts"] = 0.0
        e["last_ok"] = True
        e["last_err"] = ""

    def mark_fail(self, key: str, err: str):
        e = self._entry(key)
        e["fails"] += 1
        backoff = min(15.0, 0.5 * (2 ** min(e["fails"] - 1, 5)))
        e["next_retry_ts"] = time.monotonic() + backoff
        e["last_ok"] = False
        e["last_err"] = str(err)[:160]

    def snapshot(self) -> dict:
        return {k: {"last_ok": v["last_ok"], "fails": v["fails"], "last_err": v["last_err"]} for k, v in self._state.items()}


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

    def _start_stream(self, data, sr: int, gain: float, name: str) -> str:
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
        return f"PLAYING {name} ({sr}Hz)"

    async def play_async(self, track: str, gain: float = 1.0) -> str:
        if not HAS_LOCAL_AUDIO:
            raise RuntimeError("UNAVAILABLE_DEPENDENCY: install sounddevice, soundfile, numpy")
        fp = self._safe_track(track)
        # Offload blocking disk decode off the asyncio event loop
        data, sr = await asyncio.to_thread(sf.read, str(fp), dtype="float32", always_2d=True)
        return self._start_stream(data, sr, gain, fp.name)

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
    def __init__(self, cfg: dict, dedup_db: Path = DEDUP_DB_FILE):
        self.cfg = cfg
        self.mode = "SAFE"  # Always boots SAFE!
        self.arm_token = ""
        self.ha_role = "ACTIVE_MASTER"
        self.master_id = ""
        self.highest_epoch = 1
        self.exec_dedup = SqliteExecDedup(dedup_db)
        self.conn_mgr = PersistentConnManager()
        self.fired_hw_cues: set[str] = set()
        self.show_run_id = f"run_{int(time.time())}"
        self.last_action_ts: dict[str, float] = {}
        self.resolume_cache: dict = {"deck": "", "connected_cols": set(), "last_ok": False}
        self.udp_clients: dict[tuple, object] = {}
        self.bridge_clients: set[web.WebSocketResponse] = set()
        self.pending_delay_tasks: set[asyncio.Task] = set()

        # Thread-safe Vosk STT model cache + lifecycle lock
        self.stt_lock = threading.Lock()
        self.stt_active = False
        self.stt_owner_ws = None
        self.stt_thread = None
        self.stt_model_cache: dict[str, object] = {}

        audio_dir = Path(
            ((cfg.get("targets") or {}).get("tracks_local") or {}).get("base_dir")
            or cfg.get("local_audio_dir")
            or (PROJECT_DIR / "audio_tracks")
        )
        self.audio_engine = LocalAudioEngine(audio_dir)

        # LAN Hub rooms: room_hash -> { epoch, seq, snapshot, retained, room_token, clients: dict[ws, (cid, queue, task)] }
        self.rooms: dict[str, dict] = {}
        self.msg_dedup = BoundedLRU(2048)

    def cancel_all_pending(self, reason: str = "manual") -> int:
        cancelled = 0
        for task in list(self.pending_delay_tasks):
            if not task.done():
                task.cancel()
                cancelled += 1
            self.pending_delay_tasks.discard(task)
        if cancelled:
            self.audit_log_bg({"event": "CANCEL_PENDING", "reason": reason, "count": cancelled})
        return cancelled

    def _audit_log_sync(self, entry: dict):
        try:
            LOGS_DIR.mkdir(parents=True, exist_ok=True)
            day = time.strftime("%Y%m%d")
            fp = LOGS_DIR / f"bridge_{day}.jsonl"
            rec = {"ts": int(time.time() * 1000), "mode": self.mode, "ha_role": self.ha_role, **entry}
            with fp.open("a", encoding="utf-8") as f:
                f.write(json.dumps(rec, ensure_ascii=False) + "\n")
        except Exception:
            pass

    async def audit_log(self, entry: dict):
        await asyncio.to_thread(self._audit_log_sync, entry)

    def audit_log_bg(self, entry: dict):
        try:
            loop = asyncio.get_running_loop()
            loop.create_task(self.audit_log(entry))
        except RuntimeError:
            self._audit_log_sync(entry)


def is_auto_ai_allowed(act: dict) -> bool:
    """Strict allowlist for AUTO_AI commands; forbids toggles and destructive ops."""
    cmd = str(act.get("cmd") or "").strip().lower()
    if cmd.startswith("toggle_") or "toggle" in cmd:
        return False
    params = act.get("params") or {}
    if cmd in AUTO_AI_ALLOWLIST:
        return True
    if cmd == "raw_osc":
        addr = str(params.get("address") or "").strip().lower()
        return any(addr.startswith(p) for p in AUTO_AI_OSC_PREFIXES)
    return False


def build_osc_packet(address: str, args: list) -> bytes:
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


async def send_soundcraft_ui(state: StudioBridgeState, target_key: str, http_session: aiohttp.ClientSession, host: str, port: int, cmds: list[str]) -> str:
    if not state.conn_mgr.can_attempt(target_key):
        raise RuntimeError("BACKOFF_WAIT: Soundcraft Ui reconnect cooldown")
    try:
        base_http = f"http://{host}:{port}"
        ws_url = f"ws://{host}:{port}/"
        try:
            async with http_session.get(f"{base_http}/socket.io/1/", timeout=ClientTimeout(total=1.5)) as r:
                if r.status == 200:
                    sid = (await r.text()).strip().split(":")[0]
                    if sid:
                        ws_url = f"ws://{host}:{port}/socket.io/1/websocket/{sid}"
        except Exception:
            pass
        async with http_session.ws_connect(ws_url, timeout=ClientTimeout(total=2.0)) as sws:
            for c in cmds:
                await sws.send_str(c)
            await asyncio.sleep(0.06)
        state.conn_mgr.mark_ok(target_key)
        return " -> ".join(cmds)
    except Exception as exc:
        state.conn_mgr.mark_fail(target_key, str(exc))
        raise


async def send_yamaha_scp(state: StudioBridgeState, target_key: str, host: str, port: int, line: str) -> str:
    if not state.conn_mgr.can_attempt(target_key):
        raise RuntimeError("BACKOFF_WAIT: Yamaha SCP reconnect cooldown")
    try:
        reader, writer = await asyncio.wait_for(asyncio.open_connection(host, int(port)), timeout=1.5)
        try:
            writer.write((line.rstrip("\r\n") + "\n").encode("ascii"))
            await writer.drain()
            resp = await asyncio.wait_for(reader.readline(), timeout=1.5)
            resp_s = resp.decode("ascii", errors="replace").strip()
            if resp_s.startswith("ERROR"):
                raise RuntimeError(f"Yamaha SCP {resp_s}")
            state.conn_mgr.mark_ok(target_key)
            return f"TCP {host}:{port} {line} -> {resp_s or 'SENT'}"
        finally:
            writer.close()
            try:
                await writer.wait_closed()
            except Exception:
                pass
    except Exception as exc:
        state.conn_mgr.mark_fail(target_key, str(exc))
        raise


async def send_obs_v5(state: StudioBridgeState, target_key: str, http_session: aiohttp.ClientSession, host: str, port: int, password: str, req_type: str, req_data: dict) -> str:
    if not state.conn_mgr.can_attempt(target_key):
        raise RuntimeError("BACKOFF_WAIT: OBS v5 reconnect cooldown")

    async def _connect_obs():
        ws_url = f"ws://{host}:{port}"
        ows = await http_session.ws_connect(ws_url, timeout=ClientTimeout(total=2.5), heartbeat=20.0)
        hello = json.loads(await asyncio.wait_for(ows.receive_str(), timeout=1.5))
        if hello.get("op") != 0:
            await ows.close()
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
            await ows.close()
            raise RuntimeError(f"OBS Identify failed: {ident_resp}")
        state.conn_mgr.obs_sessions[target_key] = ows
        return ows

    try:
        ows = state.conn_mgr.obs_sessions.get(target_key)
        if ows is None or ows.closed:
            ows = await _connect_obs()
        req_id = uuid.uuid4().hex[:10]
        try:
            await ows.send_str(json.dumps({
                "op": 6,
                "d": {"requestType": req_type, "requestId": req_id, "requestData": req_data or {}},
            }))
        except Exception:
            # Reconnect once transparently on stale persistent socket
            state.conn_mgr.obs_sessions.pop(target_key, None)
            ows = await _connect_obs()
            await ows.send_str(json.dumps({
                "op": 6,
                "d": {"requestType": req_type, "requestId": req_id, "requestData": req_data or {}},
            }))
        for _ in range(6):
            frame = json.loads(await asyncio.wait_for(ows.receive_str(), timeout=2.0))
            if frame.get("op") == 7 and (frame.get("d") or {}).get("requestId") == req_id:
                st = (frame.get("d") or {}).get("requestStatus") or {}
                if not st.get("result"):
                    raise RuntimeError(f"OBS Error {st.get('code')}: {st.get('comment')}")
                state.conn_mgr.mark_ok(target_key)
                return f"OBS {req_type} OK"
        raise RuntimeError("OBS RequestResponse timeout")
    except Exception as exc:
        old = state.conn_mgr.obs_sessions.pop(target_key, None)
        if old is not None and not old.closed:
            try:
                await old.close()
            except Exception:
                pass
        state.conn_mgr.mark_fail(target_key, str(exc))
        raise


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

    now_mono = time.monotonic()
    last_ts = state.last_action_ts.get(target_key, 0.0)
    if not dry_run and (now_mono - last_ts) < 0.05:
        await asyncio.sleep(0.05 - (now_mono - last_ts))
    state.last_action_ts[target_key] = time.monotonic()

    ttype = str(tcfg.get("type") or "").lower()
    host = tcfg.get("host", "127.0.0.1")
    wire_desc = f"{ttype}:{cmd}"
    is_unidirectional = False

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
                if params.get("transport") == "rest":
                    wire_desc = f"REST {host}:{rest_port} {addr}"
                    if not dry_run:
                        async with http_session.post(f"http://{host}:{rest_port}/api/v1{addr}", timeout=ClientTimeout(total=1.5)) as r:
                            if r.status >= 400:
                                raise RuntimeError(f"Resolume REST HTTP {r.status}")
                else:
                    is_unidirectional = True
                    wire_desc = f"OSC {host}:{osc_port} {addr} 1 · SENT (no feedback)"
                    if not dry_run:
                        send_osc_udp(state, host, osc_port, addr, [1])
            elif cmd == "clip_connect":
                layer = int(params.get("layer", 1))
                clip = int(params.get("clip", 1))
                addr = f"/composition/layers/{layer}/clips/{clip}/connect"
                is_unidirectional = True
                wire_desc = f"OSC {host}:{osc_port} {addr} 1 · SENT (no feedback)"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, [1])
            elif cmd == "tempo_bpm":
                norm = normalize_resolume_bpm(float(params.get("bpm", 120.0)))
                addr = "/composition/tempocontroller/tempo"
                is_unidirectional = True
                wire_desc = f"OSC {host}:{osc_port} {addr} {norm:.4f} · SENT (no feedback)"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, [norm])
            elif cmd == "raw_osc":
                addr = str(params.get("address") or "")
                if not addr.startswith("/"):
                    raise ValueError("Invalid OSC address")
                is_unidirectional = True
                wire_desc = f"OSC {host}:{osc_port} {addr} · SENT (no feedback)"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, params.get("args", [1]))
            else:
                addr = cmd if cmd.startswith("/") else f"/composition/columns/{int(params.get('column', 1))}/connect"
                is_unidirectional = True
                wire_desc = f"OSC {host}:{osc_port} {addr} 1 · SENT (no feedback)"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, [1])

        elif ttype in ("grandma3", "magicq", "qlc", "onyx", "osc_lighting"):
            osc_port = int(tcfg.get("osc_port", 8000))
            is_unidirectional = True
            if cmd == "raw_osc" or cmd.startswith("/"):
                addr = str(params.get("address") or cmd)
                args = params.get("args") or [1]
                if ttype == "grandma3" and addr == "/cmd":
                    txt = str(params.get("text") or "").strip()
                    if not txt:
                        return {"target": target_key, "status": "ERROR", "detail": "Empty /cmd text", "latency_ms": 0}
                    args = [txt]
                wire_desc = f"OSC {host}:{osc_port} {addr} {args} · SENT (no feedback)"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, addr, args)
            elif ttype == "grandma3":
                wire_desc = f"OSC {host}:{osc_port} /cmd '{cmd}' · SENT (no feedback)"
                if not dry_run:
                    send_osc_udp(state, host, osc_port, "/cmd", [cmd])
            else:
                wire_desc = f"OSC {host}:{osc_port} {cmd} · SENT (no feedback)"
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
                        await send_soundcraft_ui(state, target_key, http_session, host, int(tcfg.get("port", 80)), [sc_cmd])
                elif ttype in ("x32", "xr18", "x32_xr18"):
                    osc_port = int(tcfg.get("osc_port", 10024 if ttype == "xr18" else 10023))
                    addr = f"/ch/{ch:02d}/mix/on"
                    val = 0 if mute else 1
                    is_unidirectional = True
                    wire_desc = f"OSC {host}:{osc_port} {addr} {val} · SENT (no feedback)"
                    if not dry_run:
                        send_osc_udp(state, host, osc_port, addr, [val])
                elif ttype == "yamaha_scp":
                    ch0 = max(0, ch - 1)
                    scp_line = f"set MIXER:Current/InCh/Fader/On {ch0} 0 {0 if mute else 1}"
                    wire_desc = f"TCP {host}:{tcfg.get('port', 49280)} {scp_line}"
                    if not dry_run:
                        wire_desc = await send_yamaha_scp(state, target_key, host, int(tcfg.get("port", 49280)), scp_line)
            elif cmd == "mute_master" and ttype == "soundcraft_ui":
                sc_cmd = f"3:::SETD^m.mute^{1 if params.get('mute', True) else 0}"
                wire_desc = f"WS {host} {sc_cmd}"
                if not dry_run:
                    await send_soundcraft_ui(state, target_key, http_session, host, int(tcfg.get("port", 80)), [sc_cmd])
            elif cmd == "scene_recall" and ttype == "yamaha_scp":
                scene = str(params.get("scene", "001"))
                scp_line = f"ssrecall_ex {scene}"
                wire_desc = f"TCP {host}:{tcfg.get('port', 49280)} {scp_line}"
                if not dry_run:
                    wire_desc = await send_yamaha_scp(state, target_key, host, int(tcfg.get("port", 49280)), scp_line)
            elif cmd.startswith("/") and ttype in ("x32", "xr18", "x32_xr18"):
                osc_port = int(tcfg.get("osc_port", 10024 if ttype == "xr18" else 10023))
                is_unidirectional = True
                wire_desc = f"OSC {host}:{osc_port} {cmd} · SENT (no feedback)"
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
                is_unidirectional = True
                wire_desc = f"POST {url} · SENT (no feedback)"
                if not dry_run:
                    async with http_session.post(url, timeout=ClientTimeout(total=2.0)) as r:
                        txt = await r.text()
                        if r.status >= 400:
                            raise RuntimeError(f"Companion HTTP {r.status}: {txt[:120]}")
            else:
                fn = str(params.get("function", "Fade"))
                inp = str(params.get("input", "1"))
                q = {"Function": fn, "Input": inp}
                if "value" in params and params["value"] is not None:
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
                wire_desc = await send_obs_v5(state, target_key, http_session, host, obs_port, obs_pw, rtype, rdata)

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
                    wire_desc = await state.audio_engine.play_async(trk, float(params.get("gain", 1.0)))
            elif cmd == "stop":
                wire_desc = "LOCAL_AUDIO stop"
                if not dry_run:
                    wire_desc = state.audio_engine.stop()
            else:
                return {"target": target_key, "status": "UNSUPPORTED_CMD", "detail": f"local_audio unknown cmd={cmd}", "latency_ms": 0}

        elif ttype in ("midi", "msc"):
            is_unidirectional = True
            if not HAS_MIDO:
                if dry_run:
                    return {"target": target_key, "status": "DRY_RUN_OK", "detail": f"MIDI {cmd} (mido not installed)", "latency_ms": 0}
                return {"target": target_key, "status": "UNAVAILABLE_DEPENDENCY", "detail": "Install mido + python-rtmidi", "latency_ms": 0}
            if not state.conn_mgr.can_attempt(target_key):
                raise RuntimeError("BACKOFF_WAIT: MIDI reconnect cooldown")
            port_name = tcfg.get("port_name")
            if not dry_run:
                try:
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
                    state.conn_mgr.mark_ok(target_key)
                except Exception as exc:
                    state.conn_mgr.mark_fail(target_key, str(exc))
                    raise
            wire_desc = f"MIDI {port_name or 'default'} {cmd} · SENT (no feedback)"

        else:
            return {
                "target": target_key,
                "status": "UNSUPPORTED_TARGET_TYPE",
                "detail": f"No adapter for type={ttype}",
                "latency_ms": 0,
            }

        latency = int((time.monotonic() - t0) * 1000)
        final_status = "DRY_RUN_OK" if dry_run else ("SENT_NO_FEEDBACK" if is_unidirectional else "OK")
        return {
            "target": target_key,
            "status": final_status,
            "detail": wire_desc,
            "latency_ms": latency,
            "feedback": not is_unidirectional,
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
        return k, {"ok": True, "detail": f"UDP {host}:{tcfg.get('osc_port', 8000)} configured (no feedback)"}

    pairs = await asyncio.gather(*(_check_one(k, tcfg) for k, tcfg in targets.items()))
    return dict(pairs)


def _is_origin_allowed(request: web.Request, cfg: dict) -> bool:
    origin = request.headers.get("Origin")
    if not origin:
        return True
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


def create_app(cfg: dict, dedup_db: Path = DEDUP_DB_FILE) -> web.Application:
    state = StudioBridgeState(cfg, dedup_db=dedup_db)
    app = web.Application()
    app["bridge_state"] = state

    async def on_startup(app_inst):
        app_inst["http_session"] = aiohttp.ClientSession()

    async def on_cleanup(app_inst):
        _stop_hybrid_stt()
        state.cancel_all_pending("shutdown")
        state.audio_engine.stop()
        await state.conn_mgr.close_all()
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
            "version": "16.0",
            "lan_ip": get_lan_ip(),
            "port": cfg.get("bind_port", 8765),
            "mode": state.mode,
            "ha_role": state.ha_role,
            "highest_epoch": state.highest_epoch,
            "pending_tasks": len(state.pending_delay_tasks),
            "conn_health": state.conn_mgr.snapshot(),
            "targets": list((cfg.get("targets") or {}).keys()),
            "stt_engines": {
                "sherpa_onnx": HAS_SHERPA,
                "faster_whisper": HAS_FASTER_WHISPER,
                "vosk": HAS_VOSK,
                "sounddevice": HAS_SD_CAP,
            },
        }, headers=headers)

    async def handle_static(request):
        rel = (request.match_info.get("path", "") or "index.html").lstrip("/")
        parts = Path(rel).parts
        if any(p.startswith(".") for p in parts):
            raise web.HTTPNotFound()
        dist_dir = Path(cfg["static_dir"]).resolve() if cfg.get("static_dir") else (PROJECT_DIR / "dist").resolve()
        static_root = dist_dir if (dist_dir / "index.html").is_file() else PROJECT_DIR.resolve()
        is_allowed_icon = len(parts) == 2 and parts[0] == "icons" and (parts[1].endswith(".png") or parts[1].endswith(".svg") or parts[1].endswith(".ico"))
        is_allowed_asset = len(parts) == 2 and parts[0] == "assets" and any(parts[1].endswith(ext) for ext in (".js", ".mjs", ".css", ".png", ".svg", ".json", ".woff2"))
        is_allowed_script = len(parts) == 2 and parts[0] == "scripts" and parts[1].endswith(".json")
        if rel not in STATIC_ALLOWLIST and not is_allowed_icon and not is_allowed_asset and not is_allowed_script:
            raise web.HTTPNotFound()
        safe_path = (static_root / rel).resolve()
        if not safe_path.is_relative_to(static_root) or not safe_path.is_file():
            raise web.HTTPNotFound()
        return web.FileResponse(safe_path)

    async def _enqueue_client(q: asyncio.Queue, msg_str: str):
        # Backpressure: drop oldest delta if slow client queue is full so healthy peers never stall
        if q.full():
            try:
                q.get_nowait()
            except asyncio.QueueEmpty:
                pass
        try:
            q.put_nowait(msg_str)
        except asyncio.QueueFull:
            pass

    async def handle_sync_ws(request):
        if not _is_origin_allowed(request, cfg):
            raise web.HTTPForbidden(text="Origin not allowed")
        ws = web.WebSocketResponse(heartbeat=4.0, max_msg_size=512 * 1024)
        await ws.prepare(request)
        joined_room = None
        joined_cid = None
        send_q: asyncio.Queue = asyncio.Queue(maxsize=64)

        async def _writer_loop():
            try:
                while not ws.closed:
                    payload = await send_q.get()
                    await ws.send_str(payload)
            except (asyncio.CancelledError, ConnectionResetError, Exception):
                pass

        writer_task = asyncio.create_task(_writer_loop())

        def _make_snapshot_msg(room_obj: dict) -> str:
            return json.dumps({
                "type": "snapshot",
                "epoch": room_obj["epoch"],
                "seq": room_obj["seq"],
                "ts_server": int(time.time() * 1000),
                "retained": dict(room_obj["retained"]),
            })

        try:
            async for msg in ws:
                if msg.type != WSMsgType.TEXT:
                    continue
                try:
                    pkt = json.loads(msg.data)
                except Exception:
                    continue

                ptype = pkt.get("type")

                # RTT clock sync ping/pong
                if ptype == "clock_ping":
                    await _enqueue_client(send_q, json.dumps({
                        "type": "clock_pong",
                        "t_send": pkt.get("t_send", 0),
                        "t_server": int(time.time() * 1000),
                    }))
                    continue

                room_hash = str(pkt.get("room_hash") or joined_room or "")
                if not room_hash:
                    continue

                if room_hash not in state.rooms and len(state.rooms) >= 32:
                    await _enqueue_client(send_q, json.dumps({"type": "error", "detail": "ROOM_CAP_REACHED"}))
                    continue

                room = state.rooms.setdefault(room_hash, {
                    "epoch": 1,
                    "seq": 0,
                    "retained": {},
                    "clients": {},
                    "room_token": "",
                })

                if ptype == "join":
                    if len(room["clients"]) >= 64:
                        await _enqueue_client(send_q, json.dumps({"type": "error", "detail": "CLIENT_CAP_REACHED"}))
                        continue
                    req_tok = str(pkt.get("room_token") or "").strip()
                    if len(req_tok) < 12:
                        await _enqueue_client(send_q, json.dumps({"type": "error", "detail": "ROOM_TOKEN_REQUIRED"}))
                        continue
                    existing_tok = str(room.get("room_token") or "")
                    if existing_tok:
                        if not hmac.compare_digest(req_tok, existing_tok):
                            await _enqueue_client(send_q, json.dumps({"type": "error", "detail": "INVALID_ROOM_TOKEN"}))
                            continue
                    else:
                        room["room_token"] = req_tok
                    joined_room = room_hash
                    joined_cid = str(pkt.get("cid") or uuid.uuid4().hex[:8])
                    room["clients"][ws] = (joined_cid, send_q)
                    await _enqueue_client(send_q, _make_snapshot_msg(room))
                    continue

                if ptype == "resync":
                    if joined_room and joined_room == room_hash:
                        await _enqueue_client(send_q, _make_snapshot_msg(room))
                    continue

                if ptype == "pub":
                    if not joined_room or room_hash != joined_room:
                        continue
                    topic = str(pkt.get("topic") or "")
                    if not topic.startswith(f"{joined_room}/"):
                        continue
                    # Epoch fencing: strictly reject stale epochs
                    inc_epoch_raw = pkt.get("epoch")
                    if inc_epoch_raw is not None:
                        try:
                            inc_epoch = int(inc_epoch_raw)
                        except (ValueError, TypeError):
                            continue
                        if inc_epoch < room["epoch"]:
                            await _enqueue_client(send_q, json.dumps({
                                "type": "fenced",
                                "rejected_epoch": inc_epoch,
                                "current_epoch": room["epoch"],
                            }))
                            continue
                        if inc_epoch > room["epoch"]:
                            room["epoch"] = inc_epoch

                    payload = pkt.get("payload")
                    retain = bool(pkt.get("retain", False))
                    msg_id = pkt.get("msg_id")
                    if msg_id and state.msg_dedup.seen(str(msg_id), ttl_sec=120.0):
                        continue

                    room["seq"] += 1
                    ts_srv = int(time.time() * 1000)

                    if retain:
                        if payload is None or payload == "":
                            room["retained"].pop(topic, None)
                        else:
                            if len(room["retained"]) < 128 or topic in room["retained"]:
                                room["retained"][topic] = payload

                    out = json.dumps({
                        "type": "delta",
                        "epoch": room["epoch"],
                        "seq": room["seq"],
                        "ts_server": ts_srv,
                        "topic": topic,
                        "payload": payload,
                        "retained": retain,
                    })
                    for peer_ws, (_, peer_q) in list(room["clients"].items()):
                        if peer_ws is ws:
                            continue
                        await _enqueue_client(peer_q, out)
        finally:
            writer_task.cancel()
            if joined_room and joined_room in state.rooms:
                room = state.rooms[joined_room]
                room["clients"].pop(ws, None)
                if joined_cid:
                    p_topic = f"{joined_room}/p/{joined_cid}"
                    room["retained"].pop(p_topic, None)
                    bye_out = json.dumps({
                        "type": "delta",
                        "epoch": room["epoch"],
                        "seq": room["seq"],
                        "ts_server": int(time.time() * 1000),
                        "topic": p_topic,
                        "payload": "",
                        "retained": True,
                    })
                    for _, (_, peer_q) in list(room["clients"].items()):
                        await _enqueue_client(peer_q, bye_out)
                if not room["clients"]:
                    state.rooms.pop(joined_room, None)
        return ws

    def _cors_headers(request: web.Request) -> dict:
        origin = request.headers.get("Origin")
        if not origin:
            return {}
        return {
            "Access-Control-Allow-Origin": origin,
            "Access-Control-Allow-Headers": "Authorization, Content-Type",
            "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        }

    model_mgr = ModelManager(Path(cfg.get("models_dir") or get_default_models_dir())) if HAS_HYBRID_STT else None
    app["model_manager"] = model_mgr
    app["active_capture"] = None
    app["active_hybrid_stt"] = None

    async def handle_cors_options(request: web.Request):
        if not _is_origin_allowed(request, cfg):
            raise web.HTTPForbidden(text="Origin not allowed")
        return web.Response(status=204, headers=_cors_headers(request))

    async def handle_audio_devices(request: web.Request):
        if not _is_origin_allowed(request, cfg):
            raise web.HTTPForbidden(text="Origin not allowed")
        if not _check_http_bearer(request):
            raise web.HTTPUnauthorized(text="UNAUTHORIZED")
        devs = await asyncio.to_thread(list_input_devices)
        return web.json_response({"ok": True, "devices": devs}, headers=_cors_headers(request))

    async def handle_stt_status(request: web.Request):
        if not _is_origin_allowed(request, cfg):
            raise web.HTTPForbidden(text="Origin not allowed")
        if not _check_http_bearer(request):
            raise web.HTTPUnauthorized(text="UNAUTHORIZED")
        cuda_cnt, gpu_name = await asyncio.to_thread(detect_gpu_info)
        models = model_mgr.list_models_status() if model_mgr else []
        sess = app.get("active_hybrid_stt")
        return web.json_response({
            "ok": True,
            "engines": {
                "sherpa_onnx": HAS_SHERPA,
                "faster_whisper": HAS_FASTER_WHISPER,
                "vosk": HAS_VOSK,
                "sounddevice": HAS_SD_CAP,
            },
            "cuda_devices": cuda_cnt,
            "gpu_name": gpu_name,
            "models": models,
            "active": bool(sess is not None),
            "active_engine": sess.engine if sess is not None else "",
            "models_dir": str(model_mgr.models_dir) if model_mgr else "",
        }, headers=_cors_headers(request))

    async def handle_stt_download_model(request: web.Request):
        if not _is_origin_allowed(request, cfg):
            raise web.HTTPForbidden(text="Origin not allowed")
        if not _check_http_bearer(request):
            raise web.HTTPUnauthorized(text="UNAUTHORIZED")
        if not model_mgr:
            return web.json_response({"ok": False, "detail": "STT_ENGINE_MISSING"}, status=500, headers=_cors_headers(request))
        body = await request.json()
        model_id = str(body.get("model_id") or "").strip()
        if not model_id:
            return web.json_response({"ok": False, "detail": "MISSING_MODEL_ID"}, status=400, headers=_cors_headers(request))
        loop = asyncio.get_running_loop()

        def _prog(evt: dict):
            asyncio.run_coroutine_threadsafe(_broadcast_bridge(evt), loop)

        def _bg_dl():
            try:
                model_mgr.download_model(model_id, on_progress=_prog)
            except Exception:
                pass

        threading.Thread(target=_bg_dl, daemon=True).start()
        return web.json_response({"ok": True, "model_id": model_id, "status": "downloading"}, headers=_cors_headers(request))

    def _stop_hybrid_stt():
        cap = app.get("active_capture")
        sess = app.get("active_hybrid_stt")
        app["active_capture"] = None
        app["active_hybrid_stt"] = None
        if sess is not None:
            try:
                sess.stop()
            except Exception:
                pass
        if cap is not None:
            try:
                cap.stop()
            except Exception:
                pass

    async def _broadcast_bridge(payload_obj: dict):
        msg_str = json.dumps(payload_obj)
        for peer in list(state.bridge_clients):
            try:
                await peer.send_str(msg_str)
            except Exception:
                state.bridge_clients.discard(peer)

    def _check_http_bearer(request: web.Request) -> bool:
        expected_tok = str(cfg.get("auth_token") or "")
        auth_hdr = request.headers.get("Authorization", "")
        bearer = auth_hdr[7:].strip() if auth_hdr.startswith("Bearer ") else ""
        return bool(expected_tok and bearer and hmac.compare_digest(bearer, expected_tok))

    async def handle_hw_trigger(request: web.Request):
        if not _check_http_bearer(request):
            raise web.HTTPUnauthorized(text="Bearer bridge token required")
        body = await request.json()
        action = str(body.get("action") or "GO").upper()
        if action not in ("GO", "UNDO", "HOLD", "PANIC", "JUMP"):
            return web.json_response({"ok": False, "error": "Unsupported action"}, status=400)
        evt = {"v": 1, "type": "HW_TRIGGER_GO", "action": action, "line_id": body.get("line_id"), "source": str(body.get("source") or "STREAM_DECK")}
        await _broadcast_bridge(evt)
        await state.audit_log({"event": "HW_TRIGGER_GO", **evt})
        return web.json_response({"ok": True, "dispatched": len(state.bridge_clients), **evt})

    async def handle_hw_timecode(request: web.Request):
        if not _check_http_bearer(request):
            raise web.HTTPUnauthorized(text="Bearer bridge token required")
        body = await request.json()
        tc = str(body.get("tc") or "").strip()
        fps = int(body.get("fps", 25))
        if not tc:
            return web.json_response({"ok": False, "error": "tc required"}, status=400)
        evt = {"v": 1, "type": "timecode", "tc": tc, "fps": fps, "source": str(body.get("source") or "MTC_ARTNET")}
        await _broadcast_bridge(evt)
        return web.json_response({"ok": True, **evt})

    async def handle_hw_incoming(request: web.Request):
        if not _check_http_bearer(request):
            raise web.HTTPUnauthorized(text="Bearer bridge token required")
        body = await request.json()
        key = str(body.get("key") or "").strip()
        if not key:
            return web.json_response({"ok": False, "error": "key required"}, status=400)
        evt = {"v": 1, "type": "incoming_osc_midi", "key": key, "value": body.get("value")}
        await _broadcast_bridge(evt)
        return web.json_response({"ok": True, **evt})

    async def handle_bridge_ws(request):
        if not _is_origin_allowed(request, cfg):
            raise web.HTTPForbidden(text="Origin not allowed")
        if cfg.get("bridge_localhost_only") and request.remote not in ("127.0.0.1", "::1", None):
            raise web.HTTPForbidden(text="Bridge restricted to localhost")

        expected_tok = str(cfg.get("auth_token") or "")
        auth_hdr = request.headers.get("Authorization", "")
        bearer = auth_hdr[7:].strip() if auth_hdr.startswith("Bearer ") else ""
        # Never accept ?token= in URL query string (prevents secret leaks into logs/history)
        authed = bool(expected_tok and bearer and hmac.compare_digest(bearer, expected_tok))

        ws = web.WebSocketResponse(heartbeat=15.0, max_msg_size=256 * 1024)
        await ws.prepare(request)
        state.bridge_clients.add(ws)
        http_session = app["http_session"]
        conn_clock_offset_ms = 0

        try:
            await ws.send_str(json.dumps({
                "v": 1,
                "type": "HELLO_ACK",
                "version": "15.0",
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

                if not authed and ptype in ("SET_MODE", "PANIC_ALL_SAFE", "SAFE_MACRO", "EXEC_CUE", "CANCEL_PENDING", "ha_role", "PRECHECK_TARGETS", "START_STT", "STOP_STT", "UPDATE_STT_CONTEXT"):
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
                    state.conn_mgr.reset_backoff()
                    rep = await precheck_targets(state, http_session)
                    await ws.send_str(json.dumps({"v": 1, "type": "PRECHECK_RESULT", "targets": rep}))
                    continue

                if ptype == "CANCEL_PENDING":
                    count = state.cancel_all_pending("UNDO_OR_MANUAL")
                    await ws.send_str(json.dumps({"v": 1, "type": "PENDING_CANCELLED", "count": count}))
                    continue

                if ptype == "UPDATE_STT_CONTEXT":
                    sess = app.get("active_hybrid_stt")
                    if sess is not None:
                        sess.update_context_prompt(str(pkt.get("context_prompt") or ""))
                    continue

                if ptype == "START_STT":
                    req_engine = str(pkt.get("engine") or "HYBRID").upper()
                    loop = asyncio.get_running_loop()
                    # Prefer v16.0 Hybrid Offline STT (sherpa-onnx + faster-whisper + WASAPI/ASIO)
                    if HAS_HYBRID_STT and HAS_SD_CAP and model_mgr and req_engine in ("HYBRID", "SHERPA_ONLY", "WHISPER_ONLY"):
                        await asyncio.to_thread(_stop_hybrid_stt)

                        def _emit_ws(evt: dict):
                            asyncio.run_coroutine_threadsafe(_broadcast_bridge(evt), loop)

                        try:
                            cap = MixerAudioCapture(
                                device_id=pkt.get("device_id"),
                                channel_mode=str(pkt.get("channel_mode") or "LEFT"),
                                channel_index=int(pkt.get("channel_index") or 0),
                                gain_db=float(pkt.get("gain_db") or 0.0),
                                hpf_enabled=bool(pkt.get("hpf_enabled", True)),
                                on_meter=_emit_ws,
                            )
                            sess = HybridSttSession(
                                model_manager=model_mgr,
                                engine=req_engine,
                                language=str(pkt.get("language") or "ru"),
                                whisper_model=str(pkt.get("whisper_model") or "small"),
                                context_prompt=str(pkt.get("context_prompt") or ""),
                                on_event=_emit_ws,
                            )
                            cap_info = await asyncio.to_thread(cap.start)
                            loaded = await asyncio.to_thread(sess.start, cap.frame_queue)
                            app["active_capture"] = cap
                            app["active_hybrid_stt"] = sess
                            await ws.send_str(json.dumps({
                                "v": 1,
                                "type": "STT_STARTED",
                                "engine": req_engine,
                                "capture": cap_info,
                                "loaded": loaded,
                            }))
                        except Exception as exc:
                            await asyncio.to_thread(_stop_hybrid_stt)
                            await ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": f"HYBRID_STT_ERROR: {exc}"}))
                        continue

                    # Legacy Vosk fallback
                    model_dir = Path(cfg.get("vosk_model_dir") or (BRIDGE_DIR / "vosk-model"))
                    if not HAS_VOSK or not HAS_LOCAL_AUDIO:
                        await ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": "STT_UNAVAILABLE: install sherpa-onnx/faster-whisper & sounddevice"}))
                    elif not model_dir.is_dir():
                        await ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": f"STT_MODEL_NOT_FOUND: {model_dir}"}))
                    else:
                        with state.stt_lock:
                            state.stt_active = False
                            old_thread = state.stt_thread
                        if old_thread and old_thread.is_alive():
                            await asyncio.to_thread(old_thread.join, 1.5)

                        def _stt_worker(mdir_str: str):
                            try:
                                with state.stt_lock:
                                    mdl = state.stt_model_cache.get(mdir_str)
                                    if mdl is None:
                                        mdl = vosk.Model(mdir_str)
                                        state.stt_model_cache[mdir_str] = mdl
                                rec = vosk.KaldiRecognizer(mdl, 16000)

                                def _cb(indata, frames, ti, st):
                                    if not state.stt_active:
                                        raise sd.CallbackStop()
                                    if rec.AcceptWaveform(bytes(indata)):
                                        res = json.loads(rec.Result() or "{}").get("text", "").strip()
                                        if res:
                                            asyncio.run_coroutine_threadsafe(ws.send_str(json.dumps({"type": "stt_final", "text": res, "engine": "vosk"})), loop)
                                    else:
                                        part = json.loads(rec.PartialResult() or "{}").get("partial", "").strip()
                                        if part:
                                            asyncio.run_coroutine_threadsafe(ws.send_str(json.dumps({"type": "stt_interim", "text": part, "engine": "vosk"})), loop)

                                with sd.RawInputStream(samplerate=16000, blocksize=4000, dtype="int16", channels=1, callback=_cb):
                                    while state.stt_active:
                                        time.sleep(0.1)
                            except Exception as exc:
                                asyncio.run_coroutine_threadsafe(ws.send_str(json.dumps({"v": 1, "type": "ERROR", "detail": f"STT_ERROR: {exc}"})), loop)

                        with state.stt_lock:
                            state.stt_active = True
                            state.stt_owner_ws = ws
                            state.stt_thread = threading.Thread(target=_stt_worker, args=(str(model_dir),), daemon=True)
                            state.stt_thread.start()
                        await ws.send_str(json.dumps({"v": 1, "type": "STT_STARTED", "engine": "vosk"}))
                    continue

                if ptype == "STOP_STT":
                    with state.stt_lock:
                        state.stt_active = False
                    await asyncio.to_thread(_stop_hybrid_stt)
                    await ws.send_str(json.dumps({"v": 1, "type": "STT_STOPPED"}))
                    continue

                if ptype == "SET_MODE":
                    req_mode = str(pkt.get("mode") or "SAFE").upper()
                    if req_mode not in ("SAFE", "DRY_RUN", "ARMED"):
                        req_mode = "SAFE"
                    state.mode = req_mode
                    state.arm_token = secrets.token_hex(12) if req_mode == "ARMED" else ""
                    if req_mode == "SAFE":
                        state.cancel_all_pending("SET_MODE_SAFE")
                    await state.audit_log({"event": "SET_MODE", "mode": state.mode})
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
                        prev_epoch = state.highest_epoch
                        state.highest_epoch = epoch
                        state.ha_role = role
                        if role == "ACTIVE_MASTER" and mid:
                            state.master_id = mid
                        if epoch != prev_epoch:
                            state.cancel_all_pending(f"EPOCH_{prev_epoch}_TO_{epoch}")
                        if role != "ACTIVE_MASTER" and state.mode == "ARMED":
                            state.mode = "SAFE"
                            state.arm_token = ""
                    await ws.send_str(json.dumps({
                        "v": 1,
                        "type": "HA_ACK",
                        "ha_role": state.ha_role,
                        "highest_epoch": state.highest_epoch,
                        "mode": state.mode,
                    }))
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
                    cancelled = state.cancel_all_pending("SAFE_MACRO_PANIC")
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
                    await state.audit_log({"event": "SAFE_MACRO", "caller_role": caller_role, "scope": scope, "cancelled_pending": cancelled, "results": clean_res})
                    panic_pkt = json.dumps({"v": 1, "type": "PANIC_EXECUTED", "mode": state.mode, "scope": scope, "cancelled_pending": cancelled, "results": clean_res})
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
                    if not pkt.get("manual_refire") and await state.exec_dedup.check_and_record(dedup_key, dedup_ttl):
                        await ws.send_str(json.dumps({"v": 1, "type": "EXEC_RESULT", "exec_id": exec_id, "status": "DEDUP_IGNORED"}))
                        continue

                    is_dry = state.mode == "DRY_RUN"
                    source = str(pkt.get("source") or "MANUAL_CONFIRM").upper()
                    if pkt.get("manual_refire"):
                        state.conn_mgr.reset_backoff()
                    results = []
                    for act in pkt.get("actions") or []:
                        # Strict allowlist enforcement for AUTO_AI and RULE_ENGINE commands
                        if source in ("AUTO_AI", "RULE_ENGINE") and not is_auto_ai_allowed(act):
                            results.append({
                                "target": act.get("target"),
                                "status": "BLOCKED_NOT_IN_ALLOWLIST",
                                "detail": f"{source} allowlist rejected cmd={act.get('cmd')}",
                            })
                            continue
                        try:
                            delay_ms = int(act.get("delay_ms", 0))
                        except (ValueError, TypeError):
                            delay_ms = 0
                        if delay_ms > 0:
                            exp_tok = state.arm_token
                            exp_epoch = state.highest_epoch

                            async def _delayed(a=act, d=delay_ms, etok=exp_tok, eep=exp_epoch, eid=exec_id, owner_ws=ws):
                                try:
                                    await asyncio.sleep(min(10.0, d / 1000.0))
                                    if state.ha_role == "ACTIVE_MASTER" and state.highest_epoch == eep and state.mode in ("ARMED", "DRY_RUN"):
                                        if state.mode == "ARMED" and state.arm_token != etok:
                                            return
                                        res = await dispatch_action(state, a, http_session, dry_run=(state.mode == "DRY_RUN"))
                                        await state.audit_log({"event": "DELAYED_EXEC", "exec_id": eid, "result": res})
                                        if not owner_ws.closed:
                                            try:
                                                await owner_ws.send_str(json.dumps({"v": 1, "type": "DELAYED_EXEC_RESULT", "exec_id": eid, "result": res}))
                                            except Exception:
                                                pass
                                except asyncio.CancelledError:
                                    return

                            t = asyncio.create_task(_delayed())
                            state.pending_delay_tasks.add(t)
                            t.add_done_callback(state.pending_delay_tasks.discard)
                            results.append({"target": act.get("target"), "status": "SCHEDULED", "delay_ms": delay_ms})
                        else:
                            results.append(await dispatch_action(state, act, http_session, dry_run=is_dry))

                    await state.audit_log({"event": "EXEC_CUE", "exec_id": exec_id, "source": source, "age_ms": age_ms, "results": results})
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
            with state.stt_lock:
                if state.stt_owner_ws is ws:
                    state.stt_active = False
                    state.stt_owner_ws = None
        return ws

    app.router.add_get("/api/bridge/health", handle_health)
    app.router.add_get("/api/audio/devices", handle_audio_devices)
    app.router.add_get("/api/stt/status", handle_stt_status)
    app.router.add_post("/api/stt/download-model", handle_stt_download_model)
    app.router.add_options("/api/audio/devices", handle_cors_options)
    app.router.add_options("/api/stt/status", handle_cors_options)
    app.router.add_options("/api/stt/download-model", handle_cors_options)
    app.router.add_post("/api/hw/trigger", handle_hw_trigger)
    app.router.add_post("/api/hw/timecode", handle_hw_timecode)
    app.router.add_post("/api/hw/incoming", handle_hw_incoming)
    app.router.add_get("/sync", handle_sync_ws)
    app.router.add_get("/bridge", handle_bridge_ws)
    app.router.add_get("/", handle_static)
    app.router.add_get("/{path:.*}", handle_static)
    return app


def load_config(token_file: Path = TOKEN_FILE) -> dict:
    cfg = {"bind_host": "0.0.0.0", "bind_port": 8765, "default_ttl_ms": 2500, "targets": {}}
    if TARGETS_FILE.is_file():
        cfg = json.loads(TARGETS_FILE.read_text(encoding="utf-8"))
    tok = str(cfg.get("auth_token") or "").strip()
    if not tok or tok in ("CHANGE_ME", "stagesync-local-studio-v14"):
        if token_file.is_file():
            tok = token_file.read_text(encoding="utf-8").strip()
        if not tok:
            tok = secrets.token_hex(24)
            try:
                token_file.parent.mkdir(parents=True, exist_ok=True)
                token_file.write_text(tok, encoding="utf-8")
            except Exception:
                pass
        cfg["auth_token"] = tok
    return cfg


def _start_parent_pid_watchdog(parent_pid: int):
    def _watch():
        while True:
            time.sleep(2.0)
            try:
                os.kill(parent_pid, 0)
            except OSError:
                os._exit(0)
    threading.Thread(target=_watch, daemon=True).start()


if __name__ == "__main__":
    import argparse

    ap = argparse.ArgumentParser(description="StageSync Pro v16.0 Bridge & Hybrid Offline STT")
    ap.add_argument("--host", default=None)
    ap.add_argument("--port", type=int, default=None)
    ap.add_argument("--token-file", default=None)
    ap.add_argument("--static-dir", default=None)
    ap.add_argument("--models-dir", default=None)
    ap.add_argument("--parent-pid", type=int, default=0)
    args = ap.parse_args()

    tok_path = Path(args.token_file) if args.token_file else TOKEN_FILE
    cfg = load_config(token_file=tok_path)
    if args.host:
        cfg["bind_host"] = args.host
    if args.port:
        cfg["bind_port"] = args.port
    if args.static_dir:
        cfg["static_dir"] = args.static_dir
    if args.models_dir:
        cfg["models_dir"] = args.models_dir
    if args.parent_pid and args.parent_pid > 0:
        _start_parent_pid_watchdog(args.parent_pid)

    host = cfg.get("bind_host", "0.0.0.0")
    port = int(cfg.get("bind_port", 8765))
    lan_ip = get_lan_ip()
    print(f"StageSync Pro v16.0 Local Bridge listening on http://{lan_ip}:{port}/")
    print(f"  -> Local Control WS: ws://127.0.0.1:{port}/bridge")
    print(f"  -> Venue LAN Hub WS: ws://{lan_ip}:{port}/sync")
    print(f"  -> Bridge Auth Token: {cfg['auth_token']}")
    web.run_app(create_app(cfg), host=host, port=port, print=None)
