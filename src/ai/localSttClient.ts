import type { AudioInputDevice, SttStatusPayload } from '../core/types';

export interface LocalSttStartOptions {
  engine: 'HYBRID' | 'SHERPA_ONLY' | 'WHISPER_ONLY';
  deviceId: number | null;
  channelMode: 'MONO_CH' | 'LEFT' | 'RIGHT' | 'SUM_LR';
  channelIndex: number;
  gainDb: number;
  hpfEnabled: boolean;
  language: 'ru' | 'en' | 'auto';
  whisperModel: 'base' | 'small' | 'large-v3-turbo';
  contextPrompt: string;
}

/**
 * Watchdog addressing real-world failure discovered in STG101 telemetry (rows 222-234):
 * Browser Web Speech API silently stalls while mixer audio is active (-22..-42 dBFS SPEECH).
 */
export class SpeechStallWatchdog {
  private speechStartedWithNoTranscriptAt = 0;
  private lastTranscriptAt = 0;
  private restartCount = 0;
  private readonly stallThresholdMs: number;

  constructor(stallThresholdMs = 6000) {
    this.stallThresholdMs = stallThresholdMs;
  }

  markTranscript(): void {
    this.lastTranscriptAt = Date.now();
    this.speechStartedWithNoTranscriptAt = 0;
    this.restartCount = 0;
  }

  tick(isListening: boolean, dbfs: number, vadClass: string, nowMs = Date.now()): 'OK' | 'RESTART_WEB_SPEECH' | 'SWITCH_LOCAL_STT' {
    if (!isListening) {
      this.speechStartedWithNoTranscriptAt = 0;
      return 'OK';
    }
    const hasSpeechEnergy = dbfs > -42 && (vadClass === 'SPEECH' || vadClass === 'VOICE' || dbfs > -32);
    if (!hasSpeechEnergy) {
      this.speechStartedWithNoTranscriptAt = 0;
      return 'OK';
    }
    if (!this.speechStartedWithNoTranscriptAt) {
      this.speechStartedWithNoTranscriptAt = nowMs;
      return 'OK';
    }
    const elapsedSinceSpeech = nowMs - this.speechStartedWithNoTranscriptAt;
    const elapsedSinceTranscript = nowMs - this.lastTranscriptAt;
    if (elapsedSinceSpeech >= this.stallThresholdMs && elapsedSinceTranscript >= this.stallThresholdMs) {
      this.speechStartedWithNoTranscriptAt = nowMs;
      this.restartCount += 1;
      if (this.restartCount === 1) return 'RESTART_WEB_SPEECH';
      return 'SWITCH_LOCAL_STT';
    }
    return 'OK';
  }

  reset(): void {
    this.speechStartedWithNoTranscriptAt = 0;
    this.restartCount = 0;
  }
}

export function deriveBridgeHttpUrl(wsUrl: string): string {
  const raw = String(wsUrl || 'ws://127.0.0.1:8765/bridge').trim();
  return raw
    .replace(/^wss:\/\//i, 'https://')
    .replace(/^ws:\/\//i, 'http://')
    .replace(/\/bridge\/?$/i, '')
    .replace(/\/+$/, '');
}

export async function fetchBridgeAudioDevices(wsUrl: string, token: string): Promise<AudioInputDevice[]> {
  const base = deriveBridgeHttpUrl(wsUrl);
  const resp = await fetch(`${base}/api/audio/devices`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const data = await resp.json();
  return Array.isArray(data?.devices) ? data.devices : [];
}

export async function fetchBridgeSttStatus(wsUrl: string, token: string): Promise<SttStatusPayload> {
  const base = deriveBridgeHttpUrl(wsUrl);
  const resp = await fetch(`${base}/api/stt/status`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return await resp.json();
}

export async function requestBridgeModelDownload(wsUrl: string, token: string, modelId: string): Promise<{ ok: boolean; detail?: string }> {
  const base = deriveBridgeHttpUrl(wsUrl);
  const resp = await fetch(`${base}/api/stt/download-model`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ model_id: modelId }),
  });
  return await resp.json();
}

export function buildStartSttPacket(opts: LocalSttStartOptions): Record<string, unknown> {
  return {
    v: 1,
    type: 'START_STT',
    engine: opts.engine,
    device_id: opts.deviceId,
    channel_mode: opts.channelMode,
    channel_index: opts.channelIndex,
    gain_db: opts.gainDb,
    hpf_enabled: opts.hpfEnabled,
    language: opts.language,
    whisper_model: opts.whisperModel,
    context_prompt: opts.contextPrompt,
  };
}
