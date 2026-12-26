@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === StageSync Pro v14.0 — Local Studio Bridge ===
if not exist ".venv\Scripts\python.exe" (
  echo [1/2] Создаю локальное окружение .venv...
  python -m venv .venv
)
call ".venv\Scripts\activate.bat"
python -c "import aiohttp, pythonosc" 2>nul
if errorlevel 1 (
  echo [2/2] Устанавливаю aiohttp, python-osc, websockets...
  pip install --quiet -r requirements.txt
)
python stagesync_bridge.py
pause
