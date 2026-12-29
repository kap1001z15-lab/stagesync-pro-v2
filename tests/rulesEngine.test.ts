import { describe, expect, it } from 'vitest';
import { validateAutomationRules, evaluateRulesPure } from '../src/core/rulesEngine';
import type { AutomationRule } from '../src/core/types';

describe('rulesEngine module', () => {
  it('rejects toggle_* commands and conflicting rules on same trigger/target', () => {
    const bad: AutomationRule[] = [
      { id: 'r1', when: { type: 'line_uid', value: '5' }, then: { target: 'LIGHT', cmd: 'toggle_spot' } },
      { id: 'r2', when: { type: 'line_uid', value: '10' }, then: { target: 'RESOLUME', cmd: 'col 1' } },
      { id: 'r3', when: { type: 'line_uid', value: '10' }, then: { target: 'RESOLUME', cmd: 'col 2' } },
    ];
    const res = validateAutomationRules(bad);
    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(2);
  });

  it('detects variable dependency cycles via DFS', () => {
    const cyclic: AutomationRule[] = [
      { id: 'c1', when: { type: 'line_uid', value: '1' }, ifGuard: 'a == 1', then: { target: 'RESOLUME', cmd: 'col 1', setVar: 'b=1' } },
      { id: 'c2', when: { type: 'line_uid', value: '2' }, ifGuard: 'b == 1', then: { target: 'RESOLUME', cmd: 'col 2', setVar: 'a=1' } },
    ];
    const res = validateAutomationRules(cyclic);
    expect(res.ok).toBe(false);
    expect(res.errors.some((e) => e.includes('цикл'))).toBe(true);
  });

  it('evaluates DRY-RUN, guards, cooldowns, and manual_override_lock accurately', () => {
    const rules: AutomationRule[] = [
      { id: 'r_go', when: { type: 'line_uid', value: '15' }, ifGuard: 'mode==SHOW && armed && !ai_hold', then: { target: 'RESOLUME', cmd: 'col 4', cooldownMs: 5000 } },
    ];
    const baseCtx = {
      showHold: false,
      controlMode: 'AI_AUTO',
      hwSafetyMode: 'ARMED',
      sessionMode: 'SHOW',
      vars: {},
      manualOverrideLock: {},
      cooldownMap: new Map<string, number>(),
      nowMs: 10000,
    };

    const dry = evaluateRulesPure(rules, 'line_uid', 15, true, baseCtx);
    expect(dry[0].status).toBe('DRY_RUN_WOULD_FIRE');
    expect(baseCtx.cooldownMap.size).toBe(0);

    const fired = evaluateRulesPure(rules, 'line_uid', 15, false, baseCtx);
    expect(fired[0].status).toBe('FIRED');

    const cd = evaluateRulesPure(rules, 'line_uid', 15, false, { ...baseCtx, nowMs: 11000 });
    expect(cd[0].status).toBe('COOLDOWN');

    const locked = evaluateRulesPure(rules, 'line_uid', 15, false, {
      ...baseCtx,
      nowMs: 20000,
      manualOverrideLock: { RESOLUME: 25000 },
    });
    expect(locked[0].status).toBe('SKIPPED_MANUAL_OVERRIDE_LOCK');

    const held = evaluateRulesPure(rules, 'line_uid', 15, false, {
      ...baseCtx,
      nowMs: 20000,
      showHold: true,
    });
    expect(held[0].status).toBe('GUARD_FALSE');
  });
});
