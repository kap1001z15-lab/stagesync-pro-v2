# StageSync Pro v2.1 — Автономный трекер концерта (Solo & Team · 0 ₽/мес)

Кроссплатформенная PWA-система для ведения живых концертов и мероприятий (Windows, macOS, Android, iPhone/iPad) с поддержкой многоканальных USB-микшерных пультов, защитой от нештатных ситуаций и работой как на **одном устройстве (Solo)**, так и в **команде цехов (Team)**.

---

## Что исправлено и добавлено в v2.1

### 1. Стабильность аудио-тракта и точность трекинга
- **Pre-Roll 400 мс на `AudioWorklet` (16 kHz mono WAV):** для движка *Прямой канал карты → Whisper VAD* больше не обрезается первое слово фразы, устранена гонка `MediaRecorder`, а сигнал одинаково стабильно обрабатывается в Chrome, macOS, Android и iOS.
- **Многоканальные USB-пульты и карты захвата (1..16+ каналов):** динамический выбор любого входного канала (`Канал 1..N`) или стереопары (`Пара 1+2`, `3+4`...) с Aux/Sub-Group пульта.
- **Честный DSP и спектральный VAD (dBFS):** индикатор `CLIP!` перенесён **до** фильтров и компрессора; VAD оценивает энергию в речевом диапазоне `300–3400 Гц` и спектральную плоскостность (отсекает аплодисменты и бас фонограммы); калибровка шума 3с использует 85-й перцентиль (`P85 + 8 дБ`).
- **Фоновая устойчивость:** цикл VAD и `AUTO-RECOVER` вынесен из `requestAnimationFrame` в `setInterval` (не замирает при переключении на окно пульта/QLab), при этом `AUTO-RECOVER` заблокирован в блоках `MUSIC` и `GAME`.

### 2. Кроссплатформенность (Windows / Mac / Android / iPhone) и оффлайн
- **Рация (PTT) на iOS Safari & Android:** расширен `allowed_mime_types` в Supabase Storage, добавлена очистка `;codecs=...`, воспроизведение через `AudioContext.decodeAudioData()` + единый разблокированный плеер, авто-пауза локального STT во время проигрывания рации (защита от завязки), `setPointerCapture` и автостоп на 20 с.
- **Офлайн → Онлайн без отката:** при возврате Wi-Fi локальная версия помрежа не перезаписывается старой строкой из облака; `sw.js` кеширует CDN-библиотеки (`supabase-js`, `mammoth`); `localStorage` защищён от `QuotaExceededError`.
- **Лёгкое продление Master Lease:** каждые 7 сек обновляются только 3 поля аренды через `.update()`, без пересылки `script_json` и перезатирания `current_line_id`.

### 3. Безопасность ($0/мес) и Showcaller UX площадки
- **PIN комнаты + RLS:** защита чтения и записи в Supabase по заголовку `x-room-pin`, полный запрет `DELETE` для `anon`, атомарная RPC `toggle_room_cue_flag` для одновременных подтверждений цехов.
- **Безопасный вход по ссылке:** новые участники стартуют в роли «Просмотр» (`ALL`) с экраном быстрого выбора имени, цеха (автофильтр сценария) и PIN.
- **`STANDBY → READY → GO` + часы шоу:** кнопка `Готов? / ✓ Готов` на следующей неснятой строке, счётчик готовности цехов у режиссёра, живой «Замок от кармана» и мобильные нижние вкладки (`Сценарий` / `Метки` / `Рация`).
- **Очистка Storage >24ч:** `keepalive.yml` вызывает `pop_expired_walkie_paths()` и удаляет файлы физически через Supabase Storage API.

---

## Быстрое развёртывание (Вариант Б: закрытый GitHub + Cloudflare Pages Free)

### Шаг 1. Supabase Free (0 ₽)
1. Создайте проект на [supabase.com](https://supabase.com) → **SQL Editor → New Query**.
2. Вставьте целиком файл `supabase/schema.sql` и нажмите **Run** (безопасно накатывается поверх v1 и v2).
3. Возьмите в **Project Settings → API**: `Project URL`, `anon public key` и `service_role key` (только для GitHub Secrets!).

### Шаг 2. Cloudflare Worker Free (0 ₽)
1. В Cloudflare Dashboard → **Workers & Pages → Create → Create Worker** (или через `wrangler deploy` из папки `worker/`).
2. Подключите код `worker/worker.js`, добавьте **Binding**: `AI` → **Workers AI**.
3. В **Settings → Variables and Secrets** добавьте:
   - `GEMINI_API_KEY` — ключ Google AI Studio (бесплатный тариф)
   - `ACCESS_KEY` — ваш общий секретный код команды
   - `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` (опционально `TELEGRAM_CHAT_SOUND`, `TELEGRAM_CHAT_LIGHT`, `TELEGRAM_CHAT_VIDEO`, `TELEGRAM_CHAT_BACKSTAGE`, `TELEGRAM_CHAT_DIRECTOR`)
   - `ALLOWED_ORIGIN` — домен вашего сайта на Cloudflare Pages (например `https://stagesync-pro-v2.pages.dev`)

### Шаг 3. Cloudflare Pages Free (хостинг закрытого репозитория за 0 ₽)
1. В Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Выберите закрытый репозиторий `stagesync-pro-v2`.
3. Оставьте команду сборки пустой (static site), каталог вывода: `/` (корень репозитория) → **Save and Deploy**.
4. Откройте полученную `https://*.pages.dev` ссылку на Windows, Mac, Android или iPhone (на iOS в Safari: *Поделиться → На экран «Домой»*).

### Шаг 4. GitHub Actions Keepalive & Автоочистка аудио >24ч
1. В настройках репозитория: **Settings → Secrets and variables → Actions** добавьте:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
2. *Важно:* GitHub Actions автоматически ставит расписание `schedule` на паузу, если в репозитории 60 дней нет коммитов — перед крупным концертом можно запустить workflow вручную (**Actions → Supabase Keepalive & Audio Cleanup → Run workflow**).
