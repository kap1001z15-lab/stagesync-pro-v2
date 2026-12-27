# AI Agent Handoff — StageSync Pro v14.1 → StageSync Enterprise v1.0

Этот файл предназначен для передачи полного технического контекста любому AI-агенту или инженеру, чтобы можно было без потерь продолжить разработку, тестирование и развитие проекта.

---

## 1. Постоянные адреса и правило сохранности 3-2-1
- **Локальная папка проекта:** `C:\StageSync_Pro`
- **GitHub-репозиторий:** `https://github.com/kap1001z15-lab/stagesync-pro-v2` (ветка `main`, настроен `post-commit` hook авто-пуша; GitHub Actions автоматически деплоит на GitHub Pages).
- **Живой PWA-сайт:** `https://kap1001z15-lab.github.io/stagesync-pro-v2/`
- **Google Диск (папка проекта `05. Проект «StageSync Pro»`):**
  - Корень: `1ZG0r-siz10Yx-G20IIgs33WFjiukdZ9x`
  - `01_Код_и_Релизы`: `1LnL05JhZk7dZRydGGLm_13I14WuJl91U`
  - `02_Сценарии_и_Материалы`: `1HC0ZvsxrqKaCFcJx2iL_RVon2ZjB0cV8`
  - `03_Бэкапы_и_Восстановление`: `1_12igmpt_J_IhHonUkQjB-J8oYak4aI_`
- **Синхронизация бэкапа:** `C:\StageSync_Pro\scripts\sync-cloud-backup.ps1` + задача планировщика Windows `StageSync_Pro_AutoBackup` (каждые 30 минут). ID обновляемых файлов на Диске хранятся в `C:\StageSync_Pro\.sync_state.json`.
- **Важно:** секретный токен локального моста хранится только в `C:\StageSync_Pro\bridge\.bridge_token` и исключён из Git через `.gitignore`. Никогда не коммитьте `.bridge_token` и реальные ключи в репозиторий!

---

## 2. Карта текущего репозитория (`v14.1`)
- `index.html` (~12 060 строк): монолитное PWA-приложение (HTML + CSS + JS, единый дизайн-код `#090b0f`, SVG-спрайт, ИИ-трекер речи, AudioWorklet Pre-Roll, WSS MQTT + LAN WS + BroadcastChannel + Supabase sync, HA Failover `(masterEpoch, stateSeq)`, Show-Control Safety UI, Rehearsal Engine, Hard-Out, Tally OLED, Stage Confidence Monitor, Standby Matrix, Production Hub).
- `sw.js`: Service Worker (`CACHE_NAME = 'stagesync-pro-v14.1'`), stale-while-revalidate для статики, без принудительного `skipWaiting()` в `install` (защита от перезагрузки во время эфира).
- `manifest.json` & `version.json`: метаданные PWA и версия (`14.1`) для автопроверки обновлений.
- `bridge/stagesync_bridge.py`: локальный Python-сервер (`aiohttp`, `0.0.0.0:8765`):
  - `GET /` — строгий allowlist-зеркало PWA по локальному Wi-Fi;
  - `WS /sync` — LAN-хаб синхронизации комнат (`join`/`pub`, topic scoping, лимиты комнат/клиентов);
  - `WS /bridge` — управление оборудованием с 7 предохранителями (`Origin` + обязательный `AUTH`-токен из `.bridge_token`, `SAFE`/`DRY_RUN`/`ARMED`, `TTL=2500ms`, LRU-дедупликация `exec_id`, блокировка деструктивных команд для `AUTO_AI`, `ACTIVE_MASTER` фенсинг, параллельный `PANIC_ALL_SAFE`, `PRECHECK_TARGETS`);
  - Реализованы адаптеры: `resolume` (OSC + REST кэш/фолбэк), `grandma3`/`magicq`/`qlc`/`onyx`/`osc_lighting`, `soundcraft_ui` (Socket.IO WS), `x32`/`xr18`/`x32_xr18`, `yamaha_scp` (TCP 49280), `companion_v3` (HTTP), `obs_v5` (WS SHA-256 auth), `vmix` (HTTP), `local_audio` (`sounddevice`/`soundfile`), `midi`/`msc` (`mido`), опциональный `START_STT` (`vosk`).
- `bridge/targets.json`, `bridge/requirements.txt`, `bridge/start-bridge.bat`, `bridge/README.md`.
- `docs/StageSync_Enterprise_TZ.md`: полное утверждённое ТЗ v1.1 для коммерческой версии.
- `docs/StageSync_Pitch_Deck.md`: презентация для ДК, театров и инвесторов.
- `supabase/schema.sql`, `worker/worker.js`, `worker/wrangler.toml`: облачный бэкенд (опциональный, `$0/мес`).

---

## 3. Продуктовая стратегия (утверждена заказчиком)
1. **Приоритетный рынок:** РФ/СНГ (`RU`) — **театры, ДК, концертные залы и учебные площадки**, затем выход на международный рынок (`RU + EN`).
2. **Формат:** гибрид — бесплатная веб-версия (`Free PWA`, облачное распознавание речи, 1–2 устройства) + платная самостоятельная десктоп-программа (`.exe`/`.dmg`, локальный офлайн-ИИ в `Studio`, управление пультами, встроенный плеер отбивок).
3. **ТОП-5 оборудования v1.0:** `Resolume Arena`, `GrandMA3 / MagicQ / QLC+ / Art-Net / sACN`, `X32 / Soundcraft Ui / Yamaha`, `Bitfocus Companion`, `QLab / OBS / vMix` + встроенный плеер отбивок.
4. **Монетизация:** Freemium + подписки (`Pro ~2 500 ₽/мес`, `Studio/Зал ~9 900 ₽/мес`) + разовый билет на шоу + безнал/договор для ДК и театров.

---

## 4. Бэклог задач для доработки (переход от v14.1 к коммерческой v1.0 Enterprise)

### P0 — Ближайшие технические доработки текущего прототипа v14.1 (перед пилотами в ДК/театрах)
1. **Полная унификация модалок и оставшихся эмодзи в `index.html`:**
   - Привести все 12 модальных окон к единому `.modal-header` (заголовок + иконка `×`), добавить `role="dialog" aria-modal="true"` и плавную анимацию появления (`180ms`), заменить оставшиеся эмодзи в `<details>` и модалках на `<svg class="ic">`.
2. **Ограничение роста `IndexedDB` (`StageSyncTrainingDB`):**
   - Внедрить FIFO-ротацию (макс. 60 аудио-чанков / 40 МБ, макс. 5000 строк телеметрии) и подсчёт статистики через `openCursor()` вместо `getAll()`, чтобы iOS Safari не очищал хранилище на длинных концертах.
3. **Полная интеграция `OBS` / `VMIX` / `LIGHT` / `TRACK` в UI редактора меток (`#deptCueHwTarget` и `parseHwCmdToAction`):**
   - Добавить эти цели в выпадающий список `#deptCueHwTarget` и парсер команд в `index.html` (на стороне `stagesync_bridge.py` адаптеры уже работают).
4. **Проверка на реальном железе в ДК/театре (2–3 репетиции):**
   - Проверить реальные задержки `Soundcraft Ui`, `X32`, `Resolume Arena 7`, `OBS v5` и `GrandMA3`, собрать логи точности ИИ и донастроить пороги `evaluateLocalMatch` под живой зал.

### P1 — Архитектурный переход к коммерческому StageSync Enterprise v1.0 (см. `docs/StageSync_Enterprise_TZ.md`)
1. **Декомпозиция монолита:** разбить `index.html` (12 тыс. строк) на модульный TypeScript/React (или Svelte) фронтенд + сборку Vite.
2. **Десктопная оболочка и ядро (`Show Engine`):**
   - Упаковать в **Tauri** (Rust) или **Electron** + выделенный сервис `Show Engine` (Rust/Go) с Event Sourcing (`SQLite` + журнал событий).
   - Подписанные установщики `.msi`/`.exe` (Windows) и `.dmg` (macOS) с Show-Safe автообновлением.
3. **Локальный офлайн-ASR (тариф Studio):**
   - Интегрировать `whisper.cpp` (с ускорением CUDA / Metal / CPU INT8) и многоканальный захват `ASIO / CoreAudio / WASAPI` прямо в десктопное ядро.
4. **Собственный защищённый сервер синхронизации и биллинг:**
   - Заменить публичные брокеры (`EMQX`/`HiveMQ`) на собственный сервер синхронизации (TLS 1.3 + сквозное шифрование содержимого комнаты + аккаунты/RBAC + SSO для Enterprise).
   - Подключить биллинг (ЮKassa / СБП / счета для юрлиц РФ + Stripe/Paddle для EN) и офлайн-лицензии с 7-дневным льготным периодом.
5. **Расширенные интеграции v1.0:**
   - Прямой вывод `Art-Net / sACN (E1.31)`, `LTC/MTC timecode`, `NDI`-вывод для монитора сцены и встроенный плеер отбивок с фейдами.

---

## 5. Как проверять изменения (инструкция для AI-агента)
Перед любым коммитом и деплоем обязательно запускать проверки:
1. Синтаксис JS и баланс скобок в `index.html` (0 ошибок).
2. Проверка DOM: 0 дублирующихся `id="..."`, 0 несвязанных `<button id="...">`, совпадение версий в `version.json`, `sw.js`, `manifest.json`, `index.html`.
3. Регрессионный тест трекера речи (`noisy_ASR` + глоссарий алиасов).
4. Loopback-тест `bridge/stagesync_bridge.py`: `GET /api/bridge/health`, 404 на `.git`/`targets.json`, 403 на чужой `Origin`, обязательный `AUTH` через `.bridge_token`, `SAFE`/`DRY_RUN`/`ARMED`, `TTL`, `exec_id` дедупликация, `PANIC_ALL_SAFE`, ретрансляция на `/sync`.
5. Многоклиентский тест синхронизации (failover `master_epoch`, фенсинг, доставка событий).
6. После `git commit && git push origin main` — проверить статус GitHub Actions (`Deploy StageSync PWA to GitHub Pages`), проверить живой URL и обновить бэкап 3-2-1 на Google Диске.
