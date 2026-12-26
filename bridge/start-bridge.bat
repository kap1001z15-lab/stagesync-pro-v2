@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === StageSync Pro v14.1 — Local Studio Bridge ===
where python >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Python 3.10+ не найден в PATH. Установите Python и повторите попытку.
  pause
  exit /b 1
)
if not exist ".venv\Scripts\python.exe" (
  echo [1/2] Создаю локальное окружение .venv...
  python -m venv .venv
  if errorlevel 1 (
    echo [ERROR] Не удалось создать .venv.
    pause
    exit /b 1
  )
)
call ".venv\Scripts\activate.bat"
python -c "import aiohttp, pythonosc" 2>nul
if errorlevel 1 (
  echo [2/2] Устанавливаю зависимости из requirements.txt...
  pip install --quiet -r requirements.txt
  if errorlevel 1 (
    echo [ERROR] Ошибка установки зависимостей.
    pause
    exit /b 1
  )
)
python stagesync_bridge.py
pause
