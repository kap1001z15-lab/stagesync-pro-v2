"""
StageSync Pro v16.0 — Cross-platform PyInstaller Sidecar Builder
Produces: src-tauri/binaries/stagesync-bridge-<rust-target-triple>[.exe]
"""
from __future__ import annotations

import platform
import shutil
import subprocess
import sys
from pathlib import Path

BRIDGE_DIR = Path(__file__).resolve().parent
ROOT_DIR = BRIDGE_DIR.parent
OUT_BIN_DIR = ROOT_DIR / "src-tauri" / "binaries"
BUILD_TMP = BRIDGE_DIR / "_pyinstaller_build"


def detect_target_triple() -> str:
    sys_name = platform.system().lower()
    mach = platform.machine().lower()
    if sys_name == "windows":
        return "aarch64-pc-windows-msvc" if "arm" in mach else "x86_64-pc-windows-msvc"
    if sys_name == "darwin":
        return "aarch64-apple-darwin" if "arm" in mach else "x86_64-apple-darwin"
    return "aarch64-unknown-linux-gnu" if "arm" in mach else "x86_64-unknown-linux-gnu"


def main() -> None:
    triple = sys.argv[1] if len(sys.argv) > 1 else detect_target_triple()
    ext = ".exe" if "windows" in triple else ""
    out_name = f"stagesync-bridge-{triple}"
    OUT_BIN_DIR.mkdir(parents=True, exist_ok=True)
    if BUILD_TMP.exists():
        shutil.rmtree(BUILD_TMP, ignore_errors=True)

    data_sep = ";" if platform.system().lower() == "windows" else ":"
    cmd = [
        sys.executable, "-m", "PyInstaller",
        "--noconfirm",
        "--clean",
        "--onefile",
        "--name", out_name,
        "--distpath", str(OUT_BIN_DIR),
        "--workpath", str(BUILD_TMP / "work"),
        "--specpath", str(BUILD_TMP / "spec"),
        "--paths", str(BRIDGE_DIR),
        "--add-data", f"{BRIDGE_DIR / 'targets.json'}{data_sep}.",
        "--hidden-import", "audio_capture",
        "--hidden-import", "stt_engine",
        "--hidden-import", "aiohttp",
        "--hidden-import", "websockets",
        "--hidden-import", "sounddevice",
        "--hidden-import", "soundfile",
        "--hidden-import", "scipy.signal",
        "--hidden-import", "scipy._lib.messagestream",
        "--hidden-import", "sherpa_onnx",
        "--hidden-import", "faster_whisper",
        "--hidden-import", "ctranslate2",
        "--hidden-import", "pythonosc",
        "--hidden-import", "pythonosc.udp_client",
        "--hidden-import", "mido",
        "--hidden-import", "sqlite3",
        "--collect-binaries", "sherpa_onnx",
        "--collect-binaries", "ctranslate2",
        "--collect-binaries", "sounddevice",
        "--collect-data", "faster_whisper",
        str(BRIDGE_DIR / "stagesync_bridge.py"),
    ]
    print("Building sidecar:", " ".join(cmd))
    subprocess.check_call(cmd)
    final_path = OUT_BIN_DIR / f"{out_name}{ext}"
    if not final_path.is_file():
        raise FileNotFoundError(f"Expected sidecar binary not found: {final_path}")
    size_mb = final_path.stat().st_size / (1024 * 1024)
    print(f"SIDECAR_BUILD_OK: {final_path} ({size_mb:.1f} MB)")


if __name__ == "__main__":
    main()
