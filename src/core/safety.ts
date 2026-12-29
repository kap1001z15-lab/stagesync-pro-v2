import type { ScenarioValidationResult, ScriptLine, SessionMode, ZipEntryInput } from './types';
import { normalizeText } from './speechMatcher';

/**
 * Commands permitted for autonomous AI / RULE_ENGINE execution when ARMED.
 * Dangerous / destructive commands (mute_all, blackout, channel_mute ch1, raw_osc, shutdown, stop_recording)
 * are strictly forbidden from autonomous triggers.
 */
export const AUTO_AI_ALLOWLIST = new Set<string>([
  'column_connect',
  'clip_connect',
  'tempo_bpm',
  'scene',
  'api',
  'play',
  'fade_stop_all',
  'go',
  'cue_go',
  'press',
]);

export function isAutoAiActionAllowed(action: { target?: string; cmd?: string; params?: Record<string, unknown> } | null | undefined): boolean {
  if (!action) return false;
  const cmd = String(action.cmd || '').trim().toLowerCase();
  if (!cmd || cmd.includes('toggle') || cmd === 'blackout' || cmd === 'raw_osc') return false;
  if (cmd === 'channel_mute') {
    const ch = Number(action.params?.channel ?? 0);
    // Never allow autonomous AI to mute/unmute microphone channel 1
    if (ch === 1) return false;
  }
  return AUTO_AI_ALLOWLIST.has(cmd);
}

export function validateScenarioForArmed(script: ScriptLine[], skippedLines: number[] = []): ScenarioValidationResult {
  const errors: ScenarioValidationResult['errors'] = [];
  const warnings: ScenarioValidationResult['warnings'] = [];
  const exitPhraseMap = new Map<string, number>();
  let prevCueSig = '';
  let prevCueLine = -1;
  let draftCount = 0;

  for (const line of script || []) {
    if (!line || skippedLines.includes(line.id)) continue;
    if (line.approvalStatus === 'DRAFT_AI') draftCount++;
    if ((line.blockType === 'MUSIC' || line.blockType === 'GAME') && line.isHeader) {
      const ep = normalizeText(line.exitPhrase || '');
      if (!ep) {
        warnings.push({ lineId: line.id, kind: 'EMPTY_EXIT', msg: `Q${String(line.id).padStart(3, '0')}: пустая exitPhrase у блока ${line.blockType}` });
      } else if (exitPhraseMap.has(ep)) {
        errors.push({ lineId: line.id, kind: 'DUP_EXIT', msg: `Q${String(line.id).padStart(3, '0')} и Q${String(exitPhraseMap.get(ep)).padStart(3, '0')}: конфликт exitPhrase «${line.exitPhrase}»` });
      } else {
        exitPhraseMap.set(ep, line.id);
      }
    }
    if (Array.isArray(line.cues) && line.cues.length) {
      for (const c of line.cues) {
        const hw = c.hwAction && c.hwAction.target && c.hwAction.target !== 'NONE'
          ? `${c.hwAction.target}:${c.hwAction.cmd}`
          : '';
        const sig = `${c.dept}|${normalizeText(c.text || '')}|${hw}`;
        if (sig === prevCueSig && prevCueLine >= 0 && Math.abs(line.id - prevCueLine) <= 2) {
          warnings.push({ lineId: line.id, kind: 'ADJ_DUP_CUE', msg: `Q${String(prevCueLine).padStart(3, '0')} -> Q${String(line.id).padStart(3, '0')}: дублирующаяся соседняя метка [${c.dept}] «${c.text}»` });
        }
        prevCueSig = sig;
        prevCueLine = line.id;
      }
    }
  }
  if (draftCount > 0) {
    errors.push({ lineId: -1, kind: 'UNAPPROVED_DRAFT', msg: `Неподтверждённых строк со статусом DRAFT_AI: ${draftCount} (требуется APPROVED)` });
  }
  return { ok: errors.length === 0, errors, warnings, draftCount };
}

export function sanitizeSafeMacroScope(scope: string[] | undefined): Array<'light' | 'sound' | 'video'> {
  const allowed = new Set(['light', 'sound', 'video']);
  const out = (scope || ['light', 'sound', 'video'])
    .map((s) => String(s || '').trim().toLowerCase())
    .filter((s): s is 'light' | 'sound' | 'video' => allowed.has(s));
  return out.length ? Array.from(new Set(out)) : ['light', 'sound', 'video'];
}

export function canApplyAutoUpdate(showRunning: boolean, sessionMode: SessionMode | string): boolean {
  if (showRunning) return false;
  if (String(sessionMode || '').toUpperCase() === 'SHOW') return false;
  return true;
}

/**
 * Fixes BU4377S3L bug: strictly isolates telemetry & audio chunks to the requested room.
 */
export function filterTrainingRecordsByRoom<T extends { room?: string }>(records: T[], roomCode: string): T[] {
  const target = String(roomCode || '').trim().toUpperCase();
  if (!target) return [];
  return (records || []).filter((r) => String(r?.room || '').trim().toUpperCase() === target);
}

const CRC32_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

export function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function buildStoreZipBytes(entries: ZipEntryInput[]): Uint8Array {
  const enc = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const f of entries) {
    const nameB = enc.encode(f.name);
    let dataB: Uint8Array;
    if (f.content instanceof Uint8Array) {
      dataB = f.content;
    } else if (f.content instanceof ArrayBuffer) {
      dataB = new Uint8Array(f.content);
    } else if (typeof f.content === 'string') {
      dataB = enc.encode(f.content);
    } else {
      dataB = enc.encode(JSON.stringify(f.content, null, 2));
    }
    const crc = crc32(dataB);

    const lfh = new Uint8Array(30 + nameB.length);
    const lv = new DataView(lfh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(8, 0, true); // STORE
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataB.length, true);
    lv.setUint32(22, dataB.length, true);
    lv.setUint16(26, nameB.length, true);
    lfh.set(nameB, 30);
    localParts.push(lfh, dataB);

    const cdh = new Uint8Array(46 + nameB.length);
    const cv = new DataView(cdh.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataB.length, true);
    cv.setUint32(24, dataB.length, true);
    cv.setUint16(28, nameB.length, true);
    cv.setUint32(42, offset, true);
    cdh.set(nameB, 46);
    centralParts.push(cdh);

    offset += lfh.length + dataB.length;
  }

  const cdSize = centralParts.reduce((s, c) => s + c.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);

  const totalLen = offset + cdSize + eocd.length;
  const out = new Uint8Array(totalLen);
  let pos = 0;
  for (const p of localParts) { out.set(p, pos); pos += p.length; }
  for (const c of centralParts) { out.set(c, pos); pos += c.length; }
  out.set(eocd, pos);
  return out;
}

export function buildStoreZipBlob(entries: ZipEntryInput[]): Blob {
  const bytes = buildStoreZipBytes(entries);
  return new Blob([bytes as BlobPart], { type: 'application/zip' });
}
