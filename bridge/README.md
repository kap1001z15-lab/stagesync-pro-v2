# StageSync Local Studio Bridge (v14.0)

Локальный мост для главного компьютера режиссёра (`C:\StageSync_Pro\bridge\`).

## Возможности
1. **Локальный LAN-хаб (`http://<LAN_IP>:8765/` и `ws://<LAN_IP>:8765/sync`)** — если в зале пропал интернет, телефоны и планшеты подключаются по локальному Wi-Fi без задержек и без ошибок Mixed Content.
2. **Управление шоу-оборудованием (`ws://127.0.0.1:8765/bridge`):**
   - **Resolume Arena 7** (OSC `:7000` + REST `:8080/api/v1`, защита от перезапуска уже идущего клипа, Deck Lock, нормализация BPM `(bpm-20)/480`).
   - **Световые пульты** (GrandMA3 OSC `:8000`, ChamSys MagicQ, Avolites Titan HTTP `:4430`, QLC+, Onyx, MIDI/MSC).
   - **Звуковые пульты** (Soundcraft Ui WS `:80` с `3:::ALIVE`, Behringer X32/M32 `:10023` и XR18 `:10024`, Allen & Heath `:51325`, Yamaha SCP `:49280` — единая нормализация полярности Mute).
   - **Bitfocus Companion v3/v2**, **OBS Studio v5** (`:4455`), **vMix** (`:8088`), локальный плеер.
3. **7 предохранителей концерта:** старт всегда в `SAFE`, режим `DRY_RUN`, Hold-to-Arm (`arm_token`), `TTL = 2500мс`, дедупликация `exec_id`, блокировка опасных команд (`disconnectall`, `clear`, `StopStream`), и кнопка `PANIC / ALL-SAFE`.

## Запуск
Дважды кликните `start-bridge.bat`. Настройки IP-адресов и портов — в `targets.json`.
