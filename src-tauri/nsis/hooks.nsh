; StageSync Pro v16.0 — NSIS Installer Hooks
; Automatically opens TCP port 8765 for LAN Sync Hub & Studio Bridge on Private/Domain networks.

!macro NSIS_HOOK_POSTINSTALL
  nsExec::ExecToLog 'netsh advfirewall firewall delete rule name="StageSync Pro LAN Hub (TCP 8765)"'
  nsExec::ExecToLog 'netsh advfirewall firewall add rule name="StageSync Pro LAN Hub (TCP 8765)" dir=in action=allow protocol=TCP localport=8765 profile=private,domain'
!macroend

!macro NSIS_HOOK_PREUNINSTALL
  nsExec::ExecToLog 'netsh advfirewall firewall delete rule name="StageSync Pro LAN Hub (TCP 8765)"'
!macroend
