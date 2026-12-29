"""
StageSync Pro v16.0 — Hybrid Offline Streaming Speech-to-Text Engine
Combines:
  1. sherpa-onnx Streaming (low-latency ~250-400ms CPU word-by-word interim hypotheses)
  2. faster-whisper Arbiter (GPU CUDA float16/int8_float16 or CPU INT8 with live context prompt)
Zero cloud dependency once models are downloaded locally.
"""
from __future__ import annotations

import os
import queue
import tarfile
import threading
import time
import urllib.request
from pathlib import Path
from typing import Callable, Optional

import numpy as np

try:
    import sherpa_onnx
    HAS_SHERPA = True
except Exception:
    sherpa_onnx = None  # type: ignore
    HAS_SHERPA = False

try:
    import ctranslate2
    HAS_CT2 = True
except Exception:
    ctranslate2 = None  # type: ignore
    HAS_CT2 = False

try:
    from faster_whisper import WhisperModel
    HAS_FASTER_WHISPER = True
except Exception:
    WhisperModel = None  # type: ignore
    HAS_FASTER_WHISPER = False

try:
    import vosk  # noqa: F401
    HAS_VOSK = True
except Exception:
    HAS_VOSK = False


def get_default_models_dir() -> Path:
    env_dir = os.environ.get("STAGESYNC_MODELS_DIR", "").strip()
    if env_dir:
        return Path(env_dir)
    local_app = os.environ.get("LOCALAPPDATA", "").strip()
    if os.name == "nt" and local_app:
        return Path(local_app) / "StageSyncPro" / "models"
    return Path(__file__).resolve().parent / "models"


def detect_gpu_info() -> tuple[int, str]:
    if not HAS_CT2:
        return 0, "CPU"
    try:
        cnt = int(ctranslate2.get_cuda_device_count())
        if cnt > 0:
            name = "NVIDIA CUDA GPU"
            try:
                import subprocess
                out = subprocess.check_output(
                    ["nvidia-smi", "--query-gpu=name", "--format=csv,noheader"],
                    timeout=2.5,
                    stderr=subprocess.DEVNULL,
                )
                first = out.decode("utf-8", "ignore").splitlines()
                if first and first[0].strip():
                    name = first[0].strip()
            except Exception:
                pass
            return cnt, name
    except Exception:
        pass
    return 0, "CPU"


MODEL_CATALOG: dict[str, dict] = {
    "sherpa-ru-t-one": {
        "engine": "sherpa_onnx",
        "label": "sherpa-onnx RU T-one Streaming (300ms CPU)",
        "size_mb": 72,
        "archive_url": "https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-streaming-t-one-russian-2025-09-08.tar.bz2",
        "dir_name": "sherpa-onnx-streaming-t-one-russian-2025-09-08",
        "kind": "t_one_ctc",
    },
    "whisper-base": {
        "engine": "faster_whisper",
        "label": "faster-whisper Base (RU/EN, лёгкий)",
        "size_mb": 145,
        "hf_name": "base",
        "dir_name": "whisper-base",
        "kind": "whisper",
    },
    "whisper-small": {
        "engine": "faster_whisper",
        "label": "faster-whisper Small (RU/EN, высокая точность)",
        "size_mb": 465,
        "hf_name": "small",
        "dir_name": "whisper-small",
        "kind": "whisper",
    },
}


class ModelManager:
    def __init__(self, models_dir: Optional[Path] = None):
        self.models_dir = Path(models_dir) if models_dir else get_default_models_dir()
        self.models_dir.mkdir(parents=True, exist_ok=True)
        self._dl_lock = threading.Lock()
        self._downloading: dict[str, bool] = {}

    def model_path(self, model_id: str) -> Optional[Path]:
        spec = MODEL_CATALOG.get(model_id)
        if not spec:
            return None
        return self.models_dir / spec["dir_name"]

    def is_downloaded(self, model_id: str) -> bool:
        spec = MODEL_CATALOG.get(model_id)
        p = self.model_path(model_id)
        if not spec or not p or not p.is_dir():
            return False
        if spec["kind"] == "t_one_ctc":
            return (p / "model.onnx").is_file() and (p / "tokens.txt").is_file()
        if spec["kind"] == "whisper":
            return any(p.glob("*.bin")) or (p / "model.bin").is_file()
        return False

    def list_models_status(self) -> list[dict]:
        out = []
        for mid, spec in MODEL_CATALOG.items():
            p = self.model_path(mid)
            out.append({
                "id": mid,
                "engine": spec["engine"],
                "label": spec["label"],
                "size_mb": spec["size_mb"],
                "downloaded": self.is_downloaded(mid),
                "path": str(p) if p else "",
            })
        return out

    def download_model(
        self,
        model_id: str,
        on_progress: Optional[Callable[[dict], None]] = None,
    ) -> Path:
        spec = MODEL_CATALOG.get(model_id)
        if not spec:
            raise ValueError(f"Unknown model_id: {model_id}")
        target_dir = self.models_dir / spec["dir_name"]
        if self.is_downloaded(model_id):
            if on_progress:
                on_progress({"type": "STT_MODEL_PROGRESS", "model_id": model_id, "status": "ready", "percent": 100})
            return target_dir

        with self._dl_lock:
            if self._downloading.get(model_id):
                raise RuntimeError(f"Model {model_id} is already downloading")
            self._downloading[model_id] = True

        try:
            if spec["kind"] == "t_one_ctc":
                url = spec["archive_url"]
                tmp_archive = self.models_dir / f"{model_id}.tar.bz2.part"
                if on_progress:
                    on_progress({"type": "STT_MODEL_PROGRESS", "model_id": model_id, "status": "Скачивание", "percent": 2})

                def _reporthook(blocks, block_size, total_size):
                    if on_progress and total_size > 0:
                        pct = min(92.0, (blocks * block_size / total_size) * 92.0)
                        if blocks % 32 == 0:
                            on_progress({"type": "STT_MODEL_PROGRESS", "model_id": model_id, "status": "Скачивание", "percent": round(pct, 1)})

                urllib.request.urlretrieve(url, str(tmp_archive), _reporthook)
                if on_progress:
                    on_progress({"type": "STT_MODEL_PROGRESS", "model_id": model_id, "status": "Распаковка", "percent": 94})
                with tarfile.open(str(tmp_archive), "r:bz2") as tf:
                    tf.extractall(path=str(self.models_dir))
                try:
                    tmp_archive.unlink()
                except Exception:
                    pass
                if on_progress:
                    on_progress({"type": "STT_MODEL_PROGRESS", "model_id": model_id, "status": "ready", "percent": 100})
                return target_dir

            if spec["kind"] == "whisper":
                if not HAS_FASTER_WHISPER:
                    raise RuntimeError("faster-whisper is not installed")
                if on_progress:
                    on_progress({"type": "STT_MODEL_PROGRESS", "model_id": model_id, "status": "Загрузка Whisper", "percent": 10})
                from huggingface_hub import snapshot_download
                target_dir.mkdir(parents=True, exist_ok=True)
                snapshot_download(
                    repo_id=f"Systran/faster-whisper-{spec['hf_name']}",
                    local_dir=str(target_dir),
                )
                if on_progress:
                    on_progress({"type": "STT_MODEL_PROGRESS", "model_id": model_id, "status": "ready", "percent": 100})
                return target_dir

            raise ValueError(f"Unsupported model kind: {spec['kind']}")
        except Exception as exc:
            if on_progress:
                on_progress({"type": "STT_MODEL_PROGRESS", "model_id": model_id, "status": "error", "percent": 0, "detail": str(exc)})
            raise
        finally:
            with self._dl_lock:
                self._downloading.pop(model_id, None)


def _load_sherpa_recognizer(model_dir: Path, num_threads: int = 2):
    if not HAS_SHERPA:
        raise RuntimeError("sherpa-onnx is not installed")
    model_file = model_dir / "model.onnx"
    tokens_file = model_dir / "tokens.txt"
    if model_file.is_file() and tokens_file.is_file():
        return sherpa_onnx.OnlineRecognizer.from_t_one_ctc(
            model=str(model_file),
            tokens=str(tokens_file),
            num_threads=num_threads,
            provider="cpu",
            sample_rate=16000,
        )
    # Fallback: Zipformer transducer layout if user drops one manually
    encoder = next(model_dir.glob("encoder*.onnx"), None)
    decoder = next(model_dir.glob("decoder*.onnx"), None)
    joiner = next(model_dir.glob("joiner*.onnx"), None)
    if encoder and decoder and joiner and tokens_file.is_file():
        return sherpa_onnx.OnlineRecognizer.from_transducer(
            tokens=str(tokens_file),
            encoder=str(encoder),
            decoder=str(decoder),
            joiner=str(joiner),
            num_threads=num_threads,
            sample_rate=16000,
            feature_dim=80,
            decoding_method="greedy_search",
            enable_endpoint_detection=True,
        )
    raise FileNotFoundError(f"Unsupported or incomplete sherpa-onnx model dir: {model_dir}")


def _load_whisper_model(model_name_or_dir: str, prefer_cuda: bool = True):
    if not HAS_FASTER_WHISPER:
        raise RuntimeError("faster-whisper is not installed")
    cuda_cnt, _ = detect_gpu_info()
    if prefer_cuda and cuda_cnt > 0:
        for ctype in ("int8_float16", "float16", "int8"):
            try:
                mdl = WhisperModel(model_name_or_dir, device="cuda", compute_type=ctype)
                # Force a quick sanity attribute check; CUDA DLL errors can also surface on transcribe()
                return mdl, f"cuda:{ctype}"
            except Exception:
                continue
    mdl = WhisperModel(model_name_or_dir, device="cpu", compute_type="int8")
    return mdl, "cpu:int8"


class HybridSttSession:
    """Runs sherpa-onnx streaming (CPU ~300ms) + optional faster-whisper arbiter (GPU/CPU)."""

    def __init__(
        self,
        model_manager: ModelManager,
        engine: str = "HYBRID",
        language: str = "ru",
        whisper_model: str = "small",
        context_prompt: str = "",
        on_event: Optional[Callable[[dict], None]] = None,
    ):
        self.model_manager = model_manager
        self.engine = str(engine or "HYBRID").upper()
        self.language = None if language == "auto" else str(language or "ru")
        self.whisper_model_size = str(whisper_model or "small")
        self.context_prompt = str(context_prompt or "")[:600]
        self.on_event = on_event

        self._sherpa_rec = None
        self._whisper_mdl = None
        self._whisper_device = "none"
        self._prompt_lock = threading.Lock()
        self._active = False
        self._worker_thread: Optional[threading.Thread] = None
        self._whisper_queue: queue.Queue[np.ndarray] = queue.Queue(maxsize=4)
        self._whisper_thread: Optional[threading.Thread] = None

    def update_context_prompt(self, text: str) -> None:
        with self._prompt_lock:
            self.context_prompt = str(text or "")[:600]

    def _get_prompt(self) -> str:
        with self._prompt_lock:
            return self.context_prompt

    def _emit(self, evt: dict) -> None:
        if self.on_event:
            try:
                self.on_event(evt)
            except Exception:
                pass

    def _init_engines(self) -> dict:
        loaded = {"sherpa": False, "whisper": False, "whisper_device": "none"}
        if self.engine in ("HYBRID", "SHERPA_ONLY") and HAS_SHERPA:
            s_dir = self.model_manager.model_path("sherpa-ru-t-one")
            if s_dir and self.model_manager.is_downloaded("sherpa-ru-t-one"):
                self._sherpa_rec = _load_sherpa_recognizer(s_dir)
                loaded["sherpa"] = True
        if self.engine in ("HYBRID", "WHISPER_ONLY") and HAS_FASTER_WHISPER:
            local_key = f"whisper-{self.whisper_model_size}"
            if self.model_manager.is_downloaded(local_key):
                src = str(self.model_manager.model_path(local_key))
            else:
                src = self.whisper_model_size
            try:
                self._whisper_mdl, self._whisper_device = _load_whisper_model(src, prefer_cuda=True)
                loaded["whisper"] = True
                loaded["whisper_device"] = self._whisper_device
            except Exception:
                loaded["whisper"] = False
        if not loaded["sherpa"] and not loaded["whisper"]:
            raise RuntimeError("No offline STT model loaded. Download sherpa-ru-t-one or whisper model first.")
        return loaded

    def _run_whisper_on_segment(self, pcm: np.ndarray) -> tuple[str, float]:
        t0 = time.monotonic()
        if self._whisper_mdl is None:
            return "", 0.0
        try:
            segments, _ = self._whisper_mdl.transcribe(
                pcm,
                language=self.language,
                beam_size=1,
                vad_filter=True,
                initial_prompt=self._get_prompt() or None,
                without_timestamps=True,
            )
            text = " ".join(s.text.strip() for s in segments if s.text).strip()
            return text, (time.monotonic() - t0) * 1000.0
        except Exception as exc:
            # Graceful auto-fallback if CUDA DLL (e.g. cublas64_12.dll) is missing on customer PC
            if self._whisper_device.startswith("cuda"):
                local_key = f"whisper-{self.whisper_model_size}"
                src = str(self.model_manager.model_path(local_key)) if self.model_manager.is_downloaded(local_key) else self.whisper_model_size
                self._whisper_mdl, self._whisper_device = _load_whisper_model(src, prefer_cuda=False)
                segments, _ = self._whisper_mdl.transcribe(
                    pcm,
                    language=self.language,
                    beam_size=1,
                    vad_filter=True,
                    initial_prompt=self._get_prompt() or None,
                    without_timestamps=True,
                )
                text = " ".join(s.text.strip() for s in segments if s.text).strip()
                return text, (time.monotonic() - t0) * 1000.0
            raise exc

    def start(self, frame_queue: queue.Queue) -> dict:
        loaded = self._init_engines()
        self._active = True

        def _whisper_loop():
            while self._active:
                try:
                    seg = self._whisper_queue.get(timeout=0.25)
                except queue.Empty:
                    continue
                try:
                    text, lat_ms = self._run_whisper_on_segment(seg)
                    if text:
                        self._emit({
                            "type": "stt_final",
                            "text": text,
                            "engine": f"whisper:{self._whisper_device}",
                            "latency_ms": round(lat_ms, 1),
                        })
                except Exception as exc:
                    self._emit({"v": 1, "type": "ERROR", "detail": f"WHISPER_ERR: {exc}"})

        def _stream_loop():
            s_stream = self._sherpa_rec.create_stream() if self._sherpa_rec else None
            last_interim = ""
            speech_buf: list[np.ndarray] = []
            silence_frames = 0
            speaking = False

            while self._active:
                try:
                    chunk, vad_speech, _dbfs = frame_queue.get(timeout=0.2)
                except queue.Empty:
                    continue

                if s_stream is not None:
                    t0 = time.monotonic()
                    s_stream.accept_waveform(16000, chunk.tolist())
                    while self._sherpa_rec.is_ready(s_stream):
                        self._sherpa_rec.decode_stream(s_stream)
                    res_text = self._sherpa_rec.get_result(s_stream).strip()
                    if res_text and res_text != last_interim:
                        last_interim = res_text
                        lat_ms = (time.monotonic() - t0) * 1000.0
                        self._emit({
                            "type": "stt_interim",
                            "text": res_text,
                            "engine": "sherpa-onnx",
                            "latency_ms": round(lat_ms, 1),
                        })
                    if self._sherpa_rec.is_endpoint(s_stream):
                        final_t = self._sherpa_rec.get_result(s_stream).strip()
                        if final_t:
                            self._emit({
                                "type": "stt_final",
                                "text": final_t,
                                "engine": "sherpa-onnx",
                                "latency_ms": round((time.monotonic() - t0) * 1000.0, 1),
                            })
                        self._sherpa_rec.reset(s_stream)
                        last_interim = ""

                # Accumulate speech segments for faster-whisper arbiter (max 4.5s window or 0.6s trailing silence)
                if self._whisper_mdl is not None:
                    if vad_speech:
                        speaking = True
                        silence_frames = 0
                        speech_buf.append(chunk)
                    elif speaking:
                        silence_frames += 1
                        speech_buf.append(chunk)
                    if speaking and (len(speech_buf) >= 45 or silence_frames >= 6):
                        pcm = np.concatenate(speech_buf)
                        speech_buf.clear()
                        speaking = False
                        silence_frames = 0
                        if len(pcm) >= 6400:  # >= 0.4s
                            if self._whisper_queue.full():
                                try:
                                    self._whisper_queue.get_nowait()
                                except queue.Empty:
                                    pass
                            self._whisper_queue.put_nowait(pcm)

        if self._whisper_mdl is not None:
            self._whisper_thread = threading.Thread(target=_whisper_loop, daemon=True)
            self._whisper_thread.start()
        self._worker_thread = threading.Thread(target=_stream_loop, daemon=True)
        self._worker_thread.start()
        return loaded

    def stop(self) -> None:
        self._active = False
        if self._worker_thread and self._worker_thread.is_alive():
            self._worker_thread.join(timeout=1.5)
        if self._whisper_thread and self._whisper_thread.is_alive():
            self._whisper_thread.join(timeout=1.5)

    def transcribe_pcm_buffer(self, pcm_16k_f32: np.ndarray) -> dict:
        """Utility for field benchmarks & unit tests: feeds raw 16 kHz mono float32 PCM directly."""
        out = {"sherpa_text": "", "sherpa_ms": 0.0, "whisper_text": "", "whisper_ms": 0.0, "whisper_device": self._whisper_device}
        if self._sherpa_rec is not None:
            t0 = time.monotonic()
            st = self._sherpa_rec.create_stream()
            step = 1600
            for i in range(0, len(pcm_16k_f32), step):
                st.accept_waveform(16000, pcm_16k_f32[i : i + step].tolist())
                while self._sherpa_rec.is_ready(st):
                    self._sherpa_rec.decode_stream(st)
            st.input_finished()
            while self._sherpa_rec.is_ready(st):
                self._sherpa_rec.decode_stream(st)
            out["sherpa_text"] = self._sherpa_rec.get_result(st).strip()
            out["sherpa_ms"] = round((time.monotonic() - t0) * 1000.0, 1)
        if self._whisper_mdl is not None:
            txt, wms = self._run_whisper_on_segment(pcm_16k_f32)
            out["whisper_text"] = txt
            out["whisper_ms"] = round(wms, 1)
            out["whisper_device"] = self._whisper_device
        return out
