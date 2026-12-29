import './styles/tokens.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/responsive.css';

import * as cryptoMod from './core/crypto';
import * as speechMod from './core/speechMatcher';
import * as rulesMod from './core/rulesEngine';
import * as safetyMod from './core/safety';
import { EpochFence, ClockSyncEstimator, BoundedOutbox } from './sync/clockAndFencing';
import * as desktopMod from './desktop/tauriBridge';
import * as sttClientMod from './ai/localSttClient';
import { startStageSyncRuntime } from './app/runtime';

const v16Api = {
  version: '16.0.0',
  crypto: cryptoMod,
  speech: speechMod,
  rules: rulesMod,
  safety: safetyMod,
  sync: { EpochFence, ClockSyncEstimator, BoundedOutbox },
  desktop: desktopMod,
  sttClient: sttClientMod,
  stallWatchdog: new sttClientMod.SpeechStallWatchdog(6000),
};

(window as unknown as Record<string, unknown>).__StageSyncV16 = v16Api;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => startStageSyncRuntime(), { once: true });
} else {
  startStageSyncRuntime();
}
