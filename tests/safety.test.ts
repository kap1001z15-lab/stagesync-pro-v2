import { describe, expect, it } from 'vitest';
import {
  isAutoAiActionAllowed,
  validateScenarioForArmed,
  sanitizeSafeMacroScope,
  canApplyAutoUpdate,
  filterTrainingRecordsByRoom,
  buildStoreZipBytes,
} from '../src/core/safety';
import { SpeechStallWatchdog } from '../src/ai/localSttClient';

describe('safety & BU4377S3L regression tests', () => {
  it('enforces AUTO_AI_ALLOWLIST and forbids blackout/toggle/ch1 mute', () => {
    expect(isAutoAiActionAllowed({ cmd: 'column_connect', params: { column: 4 } })).toBe(true);
    expect(isAutoAiActionAllowed({ cmd: 'scene', params: { sceneName: 'Cam1' } })).toBe(true);
    expect(isAutoAiActionAllowed({ cmd: 'blackout' })).toBe(false);
    expect(isAutoAiActionAllowed({ cmd: 'toggle_mute' })).toBe(false);
    expect(isAutoAiActionAllowed({ cmd: 'raw_osc' })).toBe(false);
    expect(isAutoAiActionAllowed({ cmd: 'channel_mute', params: { channel: 1, mute: false } })).toBe(false);
    expect(isAutoAiActionAllowed({ cmd: 'channel_mute', params: { channel: 2, mute: true } })).toBe(false);
  });

  it('blocks ARMED when DRAFT_AI lines or duplicate exitPhrase exist', () => {
    const res = validateScenarioForArmed([
      { id: 1, text: 'Draft line', approvalStatus: 'DRAFT_AI' },
      { id: 2, text: 'Song 1', isHeader: true, blockType: 'MUSIC', exitPhrase: 'Спасибо за внимание' },
      { id: 3, text: 'Song 2', isHeader: true, blockType: 'MUSIC', exitPhrase: 'спасибо за внимание!' },
    ]);
    expect(res.ok).toBe(false);
    expect(res.draftCount).toBe(1);
    expect(res.errors.some((e) => e.kind === 'DUP_EXIT')).toBe(true);
    expect(res.errors.some((e) => e.kind === 'UNAPPROVED_DRAFT')).toBe(true);
  });

  it('sanitizes safe macros and blocks auto-updates during active SHOW', () => {
    expect(sanitizeSafeMacroScope(['light', 'hack', 'sound', 'light'])).toEqual(['light', 'sound']);
    expect(canApplyAutoUpdate(true, 'REHEARSAL')).toBe(false);
    expect(canApplyAutoUpdate(false, 'SHOW')).toBe(false);
    expect(canApplyAutoUpdate(false, 'TEST')).toBe(true);
  });

  it('REGRESSION BU4377S3L: isolates telemetry strictly by room code and builds valid ZIP bytes', () => {
    const mixed = [
      { room: 'STG101', lineId: 1, aiDecision: 'MANUAL_JUMP' },
      { room: 'BU4377S3L', lineId: 6, aiDecision: 'SAMPLE' },
      { room: 'bu4377s3l', lineId: 7, aiDecision: 'AI_ADVANCE' },
      { room: 'STG101', lineId: 222, aiDecision: 'MANUAL_JUMP' },
    ];
    const filtered = filterTrainingRecordsByRoom(mixed, 'BU4377S3L');
    expect(filtered).toHaveLength(2);
    expect(filtered.every((r) => r.room.toUpperCase() === 'BU4377S3L')).toBe(true);

    const zipBytes = buildStoreZipBytes([
      { name: 'stagesync-report-BU4377S3L.txt', content: 'StageSync Pro v16.0' },
      { name: 'stagesync_telemetry_BU4377S3L.jsonl', content: JSON.stringify(filtered[0]) },
    ]);
    // Verify PK\x03\x04 local file header magic
    expect(zipBytes[0]).toBe(0x50);
    expect(zipBytes[1]).toBe(0x4b);
    expect(zipBytes[2]).toBe(0x03);
    expect(zipBytes[3]).toBe(0x04);
    expect(zipBytes.length).toBeGreaterThan(100);
  });

  it('REGRESSION STG101: SpeechStallWatchdog detects silent Web Speech stall on active mixer signal', () => {
    const wd = new SpeechStallWatchdog(6000);
    expect(wd.tick(true, -29, 'SPEECH', 1000)).toBe('OK');
    expect(wd.tick(true, -29, 'SPEECH', 5000)).toBe('OK');
    expect(wd.tick(true, -29, 'SPEECH', 7100)).toBe('RESTART_WEB_SPEECH');
    expect(wd.tick(true, -29, 'SPEECH', 13200)).toBe('SWITCH_LOCAL_STT');
    wd.markTranscript();
    expect(wd.tick(true, -29, 'SPEECH', 13500)).toBe('OK');
  });
});
