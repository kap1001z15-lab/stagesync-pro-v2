param(
  [switch]$Force
)

$ErrorActionPreference = 'Continue'
$ProjectDir = 'C:\StageSync_Pro'
$BackupDir = Join-Path $ProjectDir 'backups'
$StateFile = Join-Path $ProjectDir '.sync_state.json'
$LogFile = Join-Path $BackupDir 'sync.log'

$DRIVE_CODE_ID = '1LnL05JhZk7dZRydGGLm_13I14WuJl91U'
$DRIVE_SCRIPTS_ID = '1HC0ZvsxrqKaCFcJx2iL_RVon2ZjB0cV8'
$DRIVE_BACKUP_ID = '1_12igmpt_J_IhHonUkQjB-J8oYak4aI_'
$DRIVE_TRAINING_ID = '1N4OtsFhzYif-psfDD9SW-vCbdkGKeanR'

if (!(Test-Path $BackupDir)) { New-Item -ItemType Directory -Force -Path $BackupDir | Out-Null }

function Write-SyncLog($msg) {
  $ts = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss')
  Add-Content -Path $LogFile -Value "[$ts] $msg" -Encoding UTF8
}

# 1. Вычисляем SHA-256 отпечаток ключевых файлов проекта
$trackedFiles = @()
foreach ($rel in @('index.html', 'manifest.json', 'sw.js', 'README.md', 'RECOVERY_PASSPORT.md', '.gitignore')) {
  $fp = Join-Path $ProjectDir $rel
  if (Test-Path $fp) { $trackedFiles += Get-Item $fp }
}
foreach ($sub in @('supabase', 'worker', 'scripts', 'icons', 'bridge', 'training_data', '.github\workflows')) {
  $sp = Join-Path $ProjectDir $sub
  if (Test-Path $sp) { $trackedFiles += Get-ChildItem -Path $sp -File -Recurse }
}
$trackedFiles = $trackedFiles | Sort-Object FullName -Unique

$hashLines = foreach ($f in $trackedFiles) {
  $h = (Get-FileHash -Path $f.FullName -Algorithm SHA256).Hash
  "$($f.FullName):$h"
}
$combinedBytes = [System.Text.Encoding]::UTF8.GetBytes(($hashLines -join "`n"))
$sha = [System.Security.Cryptography.SHA256]::Create()
$fingerprint = [BitConverter]::ToString($sha.ComputeHash($combinedBytes)).Replace('-', '').ToLowerInvariant()

$state = @{ fingerprint = ''; driveIds = @{} }
if (Test-Path $StateFile) {
  try {
    $loaded = Get-Content $StateFile -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($loaded.fingerprint) { $state.fingerprint = [string]$loaded.fingerprint }
    if ($loaded.driveIds) {
      $loaded.driveIds.PSObject.Properties | ForEach-Object { $state.driveIds[$_.Name] = [string]$_.Value }
    }
  } catch {}
}

if (-not $Force -and $state.fingerprint -eq $fingerprint) {
  exit 0
}

Write-SyncLog "Changes detected (fingerprint: $fingerprint). Starting backup..."

# 2. Локальный ZIP и переносимый Git Bundle
$stamp = (Get-Date).ToString('yyyy-MM-dd_HHmm')
$latestZip = Join-Path $BackupDir 'StageSync_Pro_latest.zip'
$datedZip = Join-Path $BackupDir "StageSync_Pro_$stamp.zip"
$bundlePath = Join-Path $BackupDir 'StageSync_Pro_repo.bundle'

$zipItems = @('index.html', 'manifest.json', 'sw.js', 'version.json', 'README.md', 'RECOVERY_PASSPORT.md', '.gitignore', 'icons', 'scripts', 'bridge', 'supabase', 'worker', '.github') |
  ForEach-Object { Join-Path $ProjectDir $_ } |
  Where-Object { Test-Path $_ }

if (Test-Path $latestZip) { Remove-Item $latestZip -Force }
Compress-Archive -Path $zipItems -DestinationPath $latestZip -CompressionLevel Optimal -Force
Copy-Item -Path $latestZip -Destination $datedZip -Force

# Оставляем только последние 10 датированных архивов
Get-ChildItem -Path $BackupDir -Filter 'StageSync_Pro_20*.zip' |
  Sort-Object LastWriteTime -Descending |
  Select-Object -Skip 10 |
  Remove-Item -Force -ErrorAction SilentlyContinue

# 3. Автокоммит и Push на GitHub
Push-Location $ProjectDir
try {
  $status = git -c safe.directory=C:/StageSync_Pro status --porcelain
  if ($status) {
    git -c safe.directory=C:/StageSync_Pro add -A
    git -c safe.directory=C:/StageSync_Pro commit -m "Auto-backup $(Get-Date -Format 'yyyy-MM-dd HH:mm')" | Out-Null
  }
  git -c safe.directory=C:/StageSync_Pro bundle create $bundlePath --all 2>&1 | Out-Null
  $pushOut = git -c safe.directory=C:/StageSync_Pro push origin main 2>&1
  if ($LASTEXITCODE -eq 0) {
    Write-SyncLog "GitHub push OK."
  } else {
    Write-SyncLog "GitHub push deferred/failed: $($pushOut -join ' ')"
  }
} finally {
  Pop-Location
}

# 4. Синхронизация с Google Диском через gdrive (если доступен в текущей среде)
$gdriveCmd = Get-Command gdrive -ErrorAction SilentlyContinue
if ($gdriveCmd) {
  function Sync-DriveFile($localPath, $parentId, $key) {
    if (!(Test-Path $localPath)) { return }
    $existingId = $state.driveIds[$key]
    if ($existingId) {
      $out = & $gdriveCmd.Source mutate update $existingId $localPath 2>&1
      if ($LASTEXITCODE -eq 0) {
        Write-SyncLog "Drive updated ($key): $existingId"
        return
      }
    }
    $upOut = & $gdriveCmd.Source mutate upload $localPath --parent $parentId 2>&1
    if ($LASTEXITCODE -eq 0) {
      $m = [regex]::Match(($upOut -join "`n"), 'ID:\s*([A-Za-z0-9_-]+)')
      if ($m.Success) { $state.driveIds[$key] = $m.Groups[1].Value }
      Write-SyncLog "Drive uploaded ($key): $($state.driveIds[$key])"
    } else {
      Write-SyncLog "Drive upload warning ($key): $($upOut -join ' ')"
    }
  }

  Sync-DriveFile (Join-Path $ProjectDir 'index.html') $DRIVE_CODE_ID 'index.html'
  Sync-DriveFile (Join-Path $ProjectDir 'scripts\ny-show-script.json') $DRIVE_SCRIPTS_ID 'ny-show-script.json'
  Sync-DriveFile $latestZip $DRIVE_BACKUP_ID 'StageSync_Pro_latest.zip'
  Sync-DriveFile $bundlePath $DRIVE_BACKUP_ID 'StageSync_Pro_repo.bundle'
  Sync-DriveFile (Join-Path $ProjectDir 'RECOVERY_PASSPORT.md') $DRIVE_BACKUP_ID 'RECOVERY_PASSPORT.md'
  $trainDir = Join-Path $ProjectDir 'training_data'
  if (Test-Path $trainDir) {
    Get-ChildItem -Path $trainDir -File | Where-Object { $_.Extension -in '.webm','.mp4','.jsonl','.json' } | ForEach-Object {
      $tKey = "training:$($_.Name)"
      if (-not $state.driveIds.ContainsKey($tKey) -or $_.Extension -in '.jsonl','.json') {
        Sync-DriveFile $_.FullName $DRIVE_TRAINING_ID $tKey
      }
    }
  }
} else {
  Write-SyncLog "gdrive CLI unavailable in background shell — GitHub & local ZIP/bundle synced; Drive sync runs via Antigravity session."
}

$state.fingerprint = $fingerprint
$state | ConvertTo-Json -Depth 4 | Set-Content -Path $StateFile -Encoding UTF8
Write-SyncLog "Backup cycle complete."
