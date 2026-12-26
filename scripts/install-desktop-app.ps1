$ErrorActionPreference = 'Stop'
$AppUrl = 'https://kap1001z15-lab.github.io/stagesync-pro-v2/'
$IconPath = 'C:\StageSync_Pro\icons\icon.ico'

$BrowserExe = @(
  "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "${env:LOCALAPPDATA}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles}\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $BrowserExe) {
  Write-Error 'Edge or Chrome not found for standalone app mode.'
  exit 1
}

$WshShell = New-Object -ComObject WScript.Shell
$Targets = @(
  (Join-Path ([Environment]::GetFolderPath('Desktop')) 'StageSync Pro.lnk'),
  (Join-Path ([Environment]::GetFolderPath('Programs')) 'StageSync Pro.lnk')
)

foreach ($lnkPath in $Targets) {
  $sc = $WshShell.CreateShortcut($lnkPath)
  $sc.TargetPath = $BrowserExe
  $sc.Arguments = "--app=$AppUrl"
  $sc.WorkingDirectory = 'C:\StageSync_Pro'
  $sc.Description = 'StageSync Pro v13.0 — Концертная консоль режиссёра'
  if (Test-Path $IconPath) { $sc.IconLocation = $IconPath }
  $sc.Save()
  Write-Output "SHORTCUT_CREATED: $lnkPath"
}
