# StageSync Pro v16.0 — Local Desktop Sidecar & Build Helper
$ErrorActionPreference = 'Stop'
$env:PATH = 'C:\Program Files\nodejs;' + $env:PATH
Set-Location 'C:\StageSync_Pro'

Write-Host '1/3 Running unit tests & Vite build...'
npm test
if ($LASTEXITCODE -ne 0) { throw 'Vitest failed' }
npm run build
if ($LASTEXITCODE -ne 0) { throw 'Vite build failed' }

Write-Host '2/3 Building PyInstaller sidecar binary...'
python bridge/build_sidecar.py
if ($LASTEXITCODE -ne 0) { throw 'Sidecar build failed' }

Write-Host '3/3 Sidecar ready in src-tauri\binaries\.'
Write-Host 'To build StageSyncPro-Setup.exe: either trigger GitHub Actions release-desktop.yml OR install Rustup + VS C++ Build Tools and run npx tauri build.'
