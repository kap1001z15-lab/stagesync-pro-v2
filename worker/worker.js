/**
 * StageSync Pro v2.1 — Cloudflare Worker Free (прокси ИИ и Telegram-уведомлений)
 *
 * Эндпоинты:
 *   GET  /api/health      — проверка доступности и активных модулей
 *   POST /api/transcribe  — расшифровка аудио (Cloudflare Workers AI Whisper, до 512 КБ)
 *   POST /api/analyze     — арбитр сценария (Gemini 3.5 Flash-Lite, текст + опционально аудио)
 *   POST /api/autotag     — ИИ-авторазметка подсказок цехам и типов блоков
 *   POST /api/notify      — отправка срочных меток и команд рации в Telegram
 */

const MAX_WHISPER_BYTES = 512 * 1024;
const MAX_GEMINI_AUDIO_BYTES = 1536 * 1024;

function corsHeaders(env, origin) {
  const raw = String(env.ALLOWED_ORIGIN || '*').trim();
  let allowOrigin = '*';
  if (raw !== '*') {
    const list = raw.split(',').map((s) => s.trim()).filter(Boolean);
    allowOrigin = list.includes(origin) ? origin : (list[0] || '*');
  }
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-StageSync-Key',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function jsonResponse(data, status, env, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(env, origin),
    },
  });
}

function timingSafeEqualStr(a, b) {
  const enc = new TextEncoder();
  const ba = enc.encode(String(a || ''));
  const bb = enc.encode(String(b || ''));
  const len = Math.max(ba.length, bb.length);
  let diff = ba.length ^ bb.length;
  for (let i = 0; i < len; i++) {
    diff |= (ba[i] || 0) ^ (bb[i] || 0);
  }
  return diff === 0;
}

function checkAccess(request, env) {
  if (!env.ACCESS_KEY) return true;
  const provided = request.headers.get('X-StageSync-Key') || '';
  return timingSafeEqualStr(provided, env.ACCESS_KEY);
}

function stripDataUrlPrefix(b64) {
  return String(b64 || '').replace(/^data:[^;]+;base64,/, '').trim();
}

function estimateBase64Bytes(cleanedB64) {
  const len = cleanedB64.length;
  if (!len) return 0;
  let padding = 0;
  if (cleanedB64.endsWith('==')) padding = 2;
  else if (cleanedB64.endsWith('=')) padding = 1;
  return Math.max(0, Math.floor((len * 3) / 4) - padding);
}

function base64ToUint8Array(cleanedB64) {
  const binary = atob(cleanedB64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function stripJsonFences(text) {
  return String(text || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

async function runWhisper(env, audioBytes, cleanedBase64, language = 'ru', prompt = '') {
  if (!env.AI) {
    throw new Error('Binding AI не подключён. В Cloudflare добавьте binding "AI" -> Workers AI.');
  }
  const model = env.WHISPER_MODEL || '@cf/openai/whisper';
  const cleanPrompt = String(prompt || '').trim().slice(0, 350);
  if (model.includes('large-v3-turbo')) {
    const payload = {
      audio: cleanedBase64,
      task: 'transcribe',
      language,
    };
    if (cleanPrompt) payload.initial_prompt = cleanPrompt;
    const res = await env.AI.run(model, payload);
    return { text: (res && res.text ? res.text : '').trim(), model };
  }
  const bytes = audioBytes || base64ToUint8Array(cleanedBase64);
  const payload = { audio: Array.from(bytes) };
  if (cleanPrompt) payload.initial_prompt = cleanPrompt;
  const res = await env.AI.run(model, payload);
  return { text: (res && res.text ? res.text : '').trim(), model };
}

async function callGemini(env, parts, systemInstruction = '', responseSchema = null) {
  if (!env.GEMINI_API_KEY) {
    throw new Error('Секрет GEMINI_API_KEY не задан в Cloudflare Worker.');
  }
  const model = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const generationConfig = {
    responseMimeType: 'application/json',
    thinkingConfig: { thinkingLevel: 'MINIMAL' },
  };
  if (responseSchema) {
    generationConfig.responseSchema = responseSchema;
  }

  const body = {
    contents: [{ role: 'user', parts }],
    generationConfig,
  };
  if (systemInstruction) {
    body.systemInstruction = { parts: [{ text: systemInstruction }] };
  }

  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': env.GEMINI_API_KEY,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(12000),
  });

  if (resp.status === 429) {
    const err = new Error('Gemini 429: превышен лимит запросов/мин, временная пауза.');
    err.status = 429;
    throw err;
  }

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Gemini API HTTP ${resp.status}: ${errText.slice(0, 260)}`);
  }

  const data = await resp.json();
  const candidate = data?.candidates?.[0];
  const raw = candidate?.content?.parts?.[0]?.text;

  if (!raw) {
    const reason = candidate?.finishReason || 'unknown';
    throw new Error(`Пустой ответ от Gemini API (finishReason: ${reason})`);
  }

  try {
    return { parsed: JSON.parse(stripJsonFences(raw)), model };
  } catch {
    throw new Error('Gemini API вернул невалидный JSON');
  }
}

function resolveTelegramChats(env, targetRole) {
  const chats = new Set();
  const roleMap = {
    SOUND: env.TELEGRAM_CHAT_SOUND,
    LIGHT: env.TELEGRAM_CHAT_LIGHT,
    VIDEO: env.TELEGRAM_CHAT_VIDEO,
    BACKSTAGE: env.TELEGRAM_CHAT_BACKSTAGE,
    DIRECTOR: env.TELEGRAM_CHAT_DIRECTOR,
  };
  if (targetRole && targetRole !== 'ALL' && roleMap[targetRole]) {
    chats.add(roleMap[targetRole]);
  }
  if (chats.size === 0 && env.TELEGRAM_CHAT_ID) {
    chats.add(env.TELEGRAM_CHAT_ID);
  }
  if (targetRole === 'ALL' && env.TELEGRAM_CHAT_ID) {
    chats.add(env.TELEGRAM_CHAT_ID);
  }
  return Array.from(chats).filter(Boolean);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '*';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(env, origin) });
    }

    if (url.pathname === '/api/health') {
      return jsonResponse(
        {
          ok: true,
          version: '2.1',
          whisper_bound: Boolean(env.AI),
          whisper_model: env.WHISPER_MODEL || '@cf/openai/whisper',
          gemini_configured: Boolean(env.GEMINI_API_KEY),
          gemini_model: env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
          telegram_configured: Boolean(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID),
          access_key_required: Boolean(env.ACCESS_KEY),
        },
        200,
        env,
        origin
      );
    }

    if (!checkAccess(request, env)) {
      return jsonResponse({ error: 'Неверный ключ доступа X-StageSync-Key' }, 401, env, origin);
    }

    try {
      // 1. Расшифровка аудио (рация или фрагмент речи со сцены)
      if (url.pathname === '/api/transcribe' && request.method === 'POST') {
        let audioBytes = null;
        let cleanedBase64 = '';
        let language = 'ru';
        let prompt = '';
        let byteSize = 0;

        const ct = request.headers.get('Content-Type') || '';
        if (ct.includes('multipart/form-data')) {
          const form = await request.formData();
          const file = form.get('audio');
          if (!file) return jsonResponse({ error: 'Поле audio обязательно' }, 400, env, origin);
          language = String(form.get('language') || 'ru');
          prompt = String(form.get('prompt') || '');
          const ab = await file.arrayBuffer();
          byteSize = ab.byteLength;
          if (byteSize === 0) return jsonResponse({ error: 'Пустой аудиофайл' }, 400, env, origin);
          if (byteSize > MAX_WHISPER_BYTES) {
            return jsonResponse({ error: 'Аудио слишком большое для Free CPU (лимит 512 КБ)' }, 413, env, origin);
          }
          audioBytes = new Uint8Array(ab);
          if ((env.WHISPER_MODEL || '').includes('large-v3-turbo')) {
            let bin = '';
            const chunk = 0x8000;
            for (let i = 0; i < audioBytes.length; i += chunk) {
              bin += String.fromCharCode(...audioBytes.subarray(i, i + chunk));
            }
            cleanedBase64 = btoa(bin);
          }
        } else {
          const body = await request.json();
          if (!body.audioBase64) {
            return jsonResponse({ error: 'Поле audioBase64 обязательно' }, 400, env, origin);
          }
          language = body.language || 'ru';
          prompt = String(body.prompt || '');
          cleanedBase64 = stripDataUrlPrefix(body.audioBase64);
          byteSize = estimateBase64Bytes(cleanedBase64);
          if (byteSize === 0) return jsonResponse({ error: 'Пустой аудиофайл' }, 400, env, origin);
          if (byteSize > MAX_WHISPER_BYTES) {
            return jsonResponse({ error: 'Аудио слишком большое для Free CPU (лимит 512 КБ)' }, 413, env, origin);
          }
        }

        const result = await runWhisper(env, audioBytes, cleanedBase64, language, prompt);
        return jsonResponse(result, 200, env, origin);
      }

      // 2. ИИ-арбитр смысла при шуме/импровизации/AUTO-RECOVER
      if (url.pathname === '/api/analyze' && request.method === 'POST') {
        const body = await request.json();
        const transcript = String(body.transcript || '').trim();
        const currentLineId = Number(body.current_line_id ?? 0);
        const currentBlockType = String(body.block_type || 'DIALOGUE');
        const candidates = Array.isArray(body.candidates) ? body.candidates.slice(0, 45) : [];

        if (!candidates.length) {
          return jsonResponse({ error: 'Список кандидатов сценария пуст' }, 400, env, origin);
        }

        const candidateText = candidates
          .map(
            (c) =>
              `[#${c.id}] (${c.blockType || 'DIALOGUE'})${c.speaker ? ' ' + c.speaker + ':' : ''} ${String(c.text || '').slice(0, 220)}${c.exitPhrase ? ' [EXIT: ' + c.exitPhrase + ']' : ''}`
          )
          .join('\n');

        const systemInstruction =
          'Ты — точный суфлёр и ИИ-арбитр помрежа в шумном концертном зале с сильным эхом (реверберацией) и фоновыми криками детей/зрителей. ' +
          'Учитывай искажения распознавания речи (например, Фрол→тролль/фронт, Ванда→банда, Ледышка→малышка) и перефразы актёров (например, «свиток я потерял» = «Кажется я его забыл»). ' +
          'Если приложено аудио — слушай прежде всего голос актёров сквозь зал. ' +
          'Если звучит громкая музыка или танцевальный номер без чётких реплик из сценария — верни scene_state: "music_or_applause" и confidence ниже 0.35. ' +
          'Отвечай строго по схеме JSON.';

        const prompt =
          `Текущая строка: #${currentLineId} (режим блока: ${currentBlockType}).\n` +
          `Последние слова со сцены (буфер 15–60 сек): "${transcript || '(нет текста, анализируй аудио если прикреплено)'}"\n\n` +
          `Строки-кандидаты:\n${candidateText}`;

        const parts = [{ text: prompt }];
        if (body.audioBase64 && body.audioMime) {
          const cleaned = stripDataUrlPrefix(body.audioBase64);
          if (estimateBase64Bytes(cleaned) > MAX_GEMINI_AUDIO_BYTES) {
            return jsonResponse({ error: 'Аудио для анализа превышает 1.5 МБ' }, 413, env, origin);
          }
          parts.push({
            inlineData: {
              mimeType: String(body.audioMime).split(';')[0],
              data: cleaned,
            },
          });
        }

        const analyzeSchema = {
          type: 'OBJECT',
          properties: {
            line_id: { type: 'INTEGER' },
            confidence: { type: 'NUMBER' },
            scene_state: {
              type: 'STRING',
              enum: ['dialogue', 'music_or_applause', 'improv_or_noise', 'game_interaction'],
            },
            reason: { type: 'STRING' },
          },
          required: ['line_id', 'confidence', 'scene_state', 'reason'],
        };

        const { parsed, model } = await callGemini(env, parts, systemInstruction, analyzeSchema);
        return jsonResponse(
          {
            line_id: Number.isFinite(Number(parsed.line_id)) ? Number(parsed.line_id) : currentLineId,
            confidence: Math.max(0, Math.min(1, Number(parsed.confidence) || 0)),
            scene_state: String(parsed.scene_state || 'improv_or_noise'),
            reason: String(parsed.reason || '').slice(0, 120),
            model,
          },
          200,
          env,
          origin
        );
      }

      // 3. ИИ-авторазметка сценария (подсказки цехам и типы блоков)
      if (url.pathname === '/api/autotag' && request.method === 'POST') {
        const body = await request.json();
        const lines = Array.isArray(body.lines) ? body.lines.slice(0, 120) : [];
        if (!lines.length) {
          return jsonResponse({ error: 'Передайте массив lines' }, 400, env, origin);
        }

        const compact = lines
          .map((l) => `[#${l.id}] ${l.speaker ? l.speaker + ': ' : ''}${String(l.text || '').slice(0, 180)}`)
          .join('\n');

        const prompt =
          'Разметь технический сценарий концерта. Для строк, где логично сработать техническим цехам, предложи короткие команды (до 7 слов). ' +
          'Также определи тип блока для заголовков/номеров (DIALOGUE, MUSIC, GAME) и примерную длительность в секундах для MUSIC.\n' +
          'Допустимые dept: SOUND, LIGHT, VIDEO, BACKSTAGE, DIRECTOR.\n' +
          `Сценарий:\n${compact}`;

        const autotagSchema = {
          type: 'OBJECT',
          properties: {
            cues: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  line_id: { type: 'INTEGER' },
                  dept: { type: 'STRING', enum: ['SOUND', 'LIGHT', 'VIDEO', 'BACKSTAGE', 'DIRECTOR'] },
                  text: { type: 'STRING' },
                },
                required: ['line_id', 'dept', 'text'],
              },
            },
            blocks: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  line_id: { type: 'INTEGER' },
                  block_type: { type: 'STRING', enum: ['DIALOGUE', 'MUSIC', 'GAME'] },
                  duration_sec: { type: 'INTEGER' },
                  exit_phrase: { type: 'STRING' },
                },
                required: ['line_id', 'block_type'],
              },
            },
          },
          required: ['cues', 'blocks'],
        };

        const { parsed, model } = await callGemini(env, [{ text: prompt }], '', autotagSchema);
        return jsonResponse(
          {
            cues: Array.isArray(parsed.cues) ? parsed.cues : [],
            blocks: Array.isArray(parsed.blocks) ? parsed.blocks : [],
            model,
          },
          200,
          env,
          origin
        );
      }

      // 4. Отправка уведомлений в Telegram (будильник на заблокированный экран)
      if (url.pathname === '/api/notify' && request.method === 'POST') {
        if (!env.TELEGRAM_BOT_TOKEN) {
          return jsonResponse({ sent: false, reason: 'TELEGRAM_BOT_TOKEN не задан' }, 200, env, origin);
        }
        const body = await request.json();
        const targetRole = String(body.target_role || 'ALL');
        const priority = String(body.priority || 'NORMAL');
        const title = String(body.title || 'StageSync').slice(0, 120);
        const text = String(body.text || '').slice(0, 2000);
        const rawAudioUrl = body.audio_url ? String(body.audio_url).trim() : '';
        const safeAudioUrl = rawAudioUrl.startsWith('https://') ? rawAudioUrl : '';
        const chats = resolveTelegramChats(env, targetRole);

        if (!chats.length) {
          return jsonResponse({ sent: false, reason: 'Не задан TELEGRAM_CHAT_ID' }, 200, env, origin);
        }

        const badge = priority === 'URGENT' ? '🚨 <b>СРОЧНО</b>' : '📣 <b>Уведомление</b>';
        let msg = `${badge} · <b>${escapeHtml(title)}</b>\n${escapeHtml(text)}`;
        if (safeAudioUrl) {
          msg += `\n🎧 <a href="${escapeHtml(safeAudioUrl)}">Прослушать голосовую запись</a>`;
        }

        const results = [];
        for (const chat_id of chats) {
          const tgResp = await fetch(
            `https://api.telegram.org/bot${encodeURIComponent(env.TELEGRAM_BOT_TOKEN)}/sendMessage`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id,
                text: msg,
                parse_mode: 'HTML',
                disable_notification: false,
              }),
              signal: AbortSignal.timeout(8000),
            }
          );
          let retryAfter = 0;
          if (tgResp.status === 429) {
            const tgErr = await tgResp.json().catch(() => ({}));
            retryAfter = Number(tgErr?.parameters?.retry_after || 5);
          }
          results.push({ chat_id, ok: tgResp.ok, status: tgResp.status, retry_after: retryAfter });
        }

        return jsonResponse({ sent: results.some((r) => r.ok), results }, 200, env, origin);
      }

      return jsonResponse({ error: 'Маршрут не найден' }, 404, env, origin);
    } catch (err) {
      const status = err && err.status ? err.status : 500;
      return jsonResponse(
        { error: err && err.message ? err.message : 'Внутренняя ошибка Worker' },
        status,
        env,
        origin
      );
    }
  },
};
