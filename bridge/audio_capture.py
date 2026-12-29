"""
StageSync Pro v16.0 — Direct Mixer Audio Capture (WASAPI / ASIO / MME / Core Audio)
Applies 100 Hz 2nd-order Butterworth HPF, software Gain Trim, RMS dBFS + Clip meter,
speech-band (300-3400 Hz) VAD gate, and resamples to 16 kHz mono float32 frames for STT.
"""
from __future__ import annotations

import math
import queue
import threading
import time
from typing import Callable, Optional

import numpy as np

try:
    import sounddevice as sd
    HAS_SOUNDDEVICE = True
except Exception:
    sd = None  # type: ignore
    HAS_SOUNDDEVICE = False

try:
    from scipy.signal import butter, sosfilt, sosfilt_zi
    HAS_SCIPY = True
except Exception:
    butter = sosfilt = sosfilt_zi = None  # type: ignore
    HAS_SCIPY = False


def _hostapi_priority(name: str) -> int:
    low = name.lower()
    if "asio" in low:
        return 0
    if "wasapi" in low:
        return 1
    if "core audio" in low:
        return 1
    if "wdm-ks" in low:
        return 2
    if "directsound" in low:
        return 3
    return 4


def list_input_devices() -> list[dict]:
    if not HAS_SOUNDDEVICE:
        return []
    devices_out: list[dict] = []
    try:
        hostapis = sd.query_hostapis()
        default_in = sd.default.device[0] if isinstance(sd.default.device, (list, tuple)) else -1
        for idx, dev in enumerate(sd.query_devices()):
            max_in = int(dev.get("max_input_channels") or 0)
            if max_in <= 0:
                continue
            ha_idx = int(dev.get("hostapi") or 0)
            ha_name = str(hostapis[ha_idx].get("name") or "Unknown") if 0 <= ha_idx < len(hostapis) else "Unknown"
            devices_out.append({
                "id": idx,
                "name": str(dev.get("name") or f"Input {idx}"),
                "hostapi": ha_name,
                "max_input_channels": max_in,
                "default_samplerate": int(round(float(dev.get("default_samplerate") or 48000))),
                "is_default": idx == default_in,
                "_prio": _hostapi_priority(ha_name),
            })
    except Exception:
        return []
    devices_out.sort(key=lambda d: (d["_prio"], not d["is_default"], d["id"]))
    for d in devices_out:
        d.pop("_prio", None)
    return devices_out


class MixerAudioCapture:
    """Captures a clean mono channel from a mixer/USB interface and emits 16 kHz float32 chunks."""

    TARGET_SR = 16000
    FRAME_SAMPLES_16K = 1600  # 100 ms

    def __init__(
        self,
        device_id: Optional[int] = None,
        channel_mode: str = "LEFT",
        channel_index: int = 0,
        gain_db: float = 0.0,
        hpf_enabled: bool = True,
        on_meter: Optional[Callable[[dict], None]] = None,
    ):
        self.device_id = device_id
        self.channel_mode = str(channel_mode or "LEFT").upper()
        self.channel_index = max(0, int(channel_index or 0))
        self.gain_linear = float(10.0 ** (max(-18.0, min(24.0, float(gain_db or 0.0))) / 20.0))
        self.hpf_enabled = bool(hpf_enabled)
        self.on_meter = on_meter

        self.frame_queue: queue.Queue[tuple[np.ndarray, bool, float]] = queue.Queue(maxsize=80)
        self._stream = None
        self._running = False
        self._last_meter_ts = 0.0
        self._resample_buf = np.zeros(0, dtype=np.float32)
        self._hpf_sos = None
        self._hpf_zi = None
        self._input_sr = self.TARGET_SR
        self._open_channels = 1
        self._lock = threading.Lock()

    def _select_mono(self, indata: np.ndarray) -> np.ndarray:
        ch_count = indata.shape[1]
        if ch_count == 1:
            return indata[:, 0].astype(np.float32, copy=False)
        if self.channel_mode == "LEFT":
            return indata[:, 0].astype(np.float32, copy=False)
        if self.channel_mode == "RIGHT":
            return indata[:, min(1, ch_count - 1)].astype(np.float32, copy=False)
        if self.channel_mode == "SUM_LR":
            return (0.5 * (indata[:, 0] + indata[:, min(1, ch_count - 1)])).astype(np.float32, copy=False)
        # MONO_CH explicit index
        return indata[:, min(self.channel_index, ch_count - 1)].astype(np.float32, copy=False)

    def _resample_to_16k(self, mono: np.ndarray, src_sr: int) -> np.ndarray:
        if src_sr == self.TARGET_SR or len(mono) == 0:
            return mono
        out_len = max(1, int(round(len(mono) * self.TARGET_SR / src_sr)))
        x_old = np.linspace(0.0, 1.0, num=len(mono), endpoint=False)
        x_new = np.linspace(0.0, 1.0, num=out_len, endpoint=False)
        return np.interp(x_new, x_old, mono).astype(np.float32)

    @staticmethod
    def _speech_band_ratio(frame_16k: np.ndarray) -> float:
        if len(frame_16k) < 256:
            return 0.0
        spec = np.abs(np.fft.rfft(frame_16k * np.hanning(len(frame_16k)))) ** 2
        total = float(np.sum(spec)) + 1e-12
        freqs = np.fft.rfftfreq(len(frame_16k), d=1.0 / 16000.0)
        band = float(np.sum(spec[(freqs >= 300.0) & (freqs <= 3400.0)]))
        return band / total

    def start(self) -> dict:
        if not HAS_SOUNDDEVICE:
            raise RuntimeError("sounddevice is not installed")
        with self._lock:
            self.stop()
            dev_info = sd.query_devices(self.device_id, "input") if self.device_id is not None else sd.query_devices(kind="input")
            max_ch = max(1, int(dev_info.get("max_input_channels") or 1))
            src_sr = int(round(float(dev_info.get("default_samplerate") or 48000)))
            if self.channel_mode == "MONO_CH":
                needed_ch = min(max_ch, self.channel_index + 1)
            elif self.channel_mode in ("RIGHT", "SUM_LR"):
                needed_ch = min(max_ch, 2)
            else:
                needed_ch = 1

            self._input_sr = src_sr
            self._open_channels = needed_ch
            self._resample_buf = np.zeros(0, dtype=np.float32)
            if self.hpf_enabled and HAS_SCIPY:
                self._hpf_sos = butter(2, 100.0, btype="highpass", fs=self.TARGET_SR, output="sos")
                self._hpf_zi = sosfilt_zi(self._hpf_sos) * 0.0
            else:
                self._hpf_sos = None
                self._hpf_zi = None

            blocksize = max(256, int(round(src_sr * 0.05)))  # 50 ms callback

            def _cb(indata, frames, time_info, status):
                if not self._running:
                    raise sd.CallbackStop()
                mono = self._select_mono(indata)
                if self.gain_linear != 1.0:
                    mono = np.clip(mono * self.gain_linear, -1.0, 1.0)
                mono_16k = self._resample_to_16k(mono, self._input_sr)
                if self._hpf_sos is not None and len(mono_16k) > 0:
                    mono_16k, self._hpf_zi = sosfilt(self._hpf_sos, mono_16k, zi=self._hpf_zi)
                    mono_16k = mono_16k.astype(np.float32, copy=False)

                self._resample_buf = np.concatenate((self._resample_buf, mono_16k))
                while len(self._resample_buf) >= self.FRAME_SAMPLES_16K:
                    chunk = self._resample_buf[: self.FRAME_SAMPLES_16K]
                    self._resample_buf = self._resample_buf[self.FRAME_SAMPLES_16K :]
                    rms = float(np.sqrt(np.mean(chunk * chunk) + 1e-12))
                    peak = float(np.max(np.abs(chunk)) + 1e-12)
                    dbfs = max(-60.0, 20.0 * math.log10(rms))
                    peak_db = max(-60.0, 20.0 * math.log10(peak))
                    speech_ratio = self._speech_band_ratio(chunk)
                    vad_speech = dbfs > -44.0 and speech_ratio >= 0.36
                    if self.frame_queue.full():
                        try:
                            self.frame_queue.get_nowait()
                        except queue.Empty:
                            pass
                    try:
                        self.frame_queue.put_nowait((chunk, vad_speech, dbfs))
                    except queue.Full:
                        pass

                    now = time.monotonic()
                    if self.on_meter and (now - self._last_meter_ts >= 0.12):
                        self._last_meter_ts = now
                        self.on_meter({
                            "type": "audio_meter",
                            "dbfs": round(dbfs, 1),
                            "peak_dbfs": round(peak_db, 1),
                            "clip": peak_db >= -1.0,
                            "vad_speech": vad_speech,
                            "speech_ratio": round(speech_ratio, 2),
                        })

            self._running = True
            self._stream = sd.InputStream(
                device=self.device_id,
                samplerate=src_sr,
                channels=needed_ch,
                dtype="float32",
                blocksize=blocksize,
                callback=_cb,
            )
            self._stream.start()
            return {
                "device_name": str(dev_info.get("name") or ""),
                "samplerate": src_sr,
                "channels": needed_ch,
                "channel_mode": self.channel_mode,
                "channel_index": self.channel_index,
                "hpf_enabled": self.hpf_enabled,
            }

    def stop(self) -> None:
        self._running = False
        if self._stream is not None:
            try:
                self._stream.stop()
                self._stream.close()
            except Exception:
                pass
            self._stream = None
