export type DeptCode = 'ALL' | 'SOUND' | 'LIGHT' | 'VIDEO' | 'BACKSTAGE' | 'ASSISTANT' | 'DIRECTOR';

export type BridgeMode = 'SAFE' | 'DRY_RUN' | 'ARMED';

export type SessionMode = 'TEST' | 'REHEARSAL' | 'SHOW';

export type SttEngineMode = 'HYBRID' | 'SHERPA_ONLY' | 'WHISPER_ONLY' | 'BROWSER_WEB_SPEECH' | 'DIRECT_WHISPER' | 'LOCAL_BRIDGE';

export interface HwAction {
  target: string;
  cmd: string;
  mode?: 'auto' | 'confirm' | 'manual';
  params?: Record<string, unknown>;
}

export interface DeptCue {
  id: string;
  dept: DeptCode | string;
  text: string;
  techNote?: string;
  hwAction?: HwAction;
}

export interface ScriptLine {
  id: number;
  text: string;
  speaker?: string;
  isHeader?: boolean;
  blockType?: 'DIALOGUE' | 'MUSIC' | 'GAME' | 'ACTION' | string;
  exitPhrase?: string;
  timecode?: string;
  approvalStatus?: 'DRAFT_AI' | 'APPROVED' | string;
  cues?: DeptCue[];
  _tokens?: string[];
}

export interface AutomationRule {
  id: string;
  when: {
    type: 'line_uid' | 'VOICE_ANCHOR' | 'timer' | 'ACK' | 'incoming_osc_midi' | string;
    value?: string;
  };
  ifGuard?: string;
  then: {
    target: string;
    cmd: string;
    delayMs?: number;
    cooldownMs?: number;
    setVar?: string;
    safetyClass?: 'NORMAL' | 'HIGH' | 'CRITICAL' | string;
  };
}

export interface TrainingTelemetryEntry {
  ts: number;
  room: string;
  lineId: number;
  expectedText?: string;
  heardInterim?: string;
  heardFinal?: string;
  vadClass?: string;
  dbfs?: number;
  liveWps?: number;
  sttEngine?: string;
  aiDecision?: string;
  manualCorrection?: boolean;
  id?: number;
}

export interface TrainingAudioChunk {
  id?: number;
  ts: number;
  room: string;
  mime?: string;
  size?: number;
  blob?: Blob;
}

export interface AudioInputDevice {
  id: number;
  name: string;
  hostapi: string;
  max_input_channels: number;
  default_samplerate: number;
  is_default: boolean;
}

export interface SttStatusPayload {
  ok: boolean;
  engines: {
    sherpa_onnx: boolean;
    faster_whisper: boolean;
    vosk: boolean;
    sounddevice: boolean;
  };
  cuda_devices: number;
  gpu_name: string;
  models: Array<{
    id: string;
    engine: string;
    label: string;
    downloaded: boolean;
    size_mb: number;
    path?: string;
  }>;
  active: boolean;
  active_engine?: string;
  models_dir: string;
}

export interface DesktopBridgeConfig {
  wsUrl: string;
  syncUrl: string;
  httpUrl: string;
  lanUrl: string;
  lanIp: string;
  port: number;
  token: string;
  isDesktop: boolean;
  version: string;
}

export interface ZipEntryInput {
  name: string;
  content: string | Uint8Array | ArrayBuffer | object;
}

export interface ScenarioValidationResult {
  ok: boolean;
  errors: Array<{ lineId: number; kind: string; msg: string }>;
  warnings: Array<{ lineId: number; kind: string; msg: string }>;
  draftCount: number;
}
