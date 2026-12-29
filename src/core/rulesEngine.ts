import type { AutomationRule } from './types';

export interface RuleValidationResult {
  ok: boolean;
  errors: string[];
}

export interface RuleEvalContext {
  showHold: boolean;
  controlMode: string;
  hwSafetyMode: string;
  sessionMode: string;
  vars: Record<string, string>;
  manualOverrideLock: Record<string, number>;
  cooldownMap: Map<string, number>;
  nowMs?: number;
}

export interface RuleFireDecision {
  ruleId: string;
  status: 'FIRED' | 'DRY_RUN_WOULD_FIRE' | 'GUARD_FALSE' | 'SKIPPED_MANUAL_OVERRIDE_LOCK' | 'COOLDOWN' | 'BLOCKED_TOGGLE_FORBIDDEN';
  target: string;
  cmd: string;
  execId?: string;
  delayMs: number;
  safetyClass: string;
}

export function validateAutomationRules(rules: AutomationRule[]): RuleValidationResult {
  const errors: string[] = [];
  const edges = new Map<string, Set<string>>();
  const triggerTargetMap = new Map<string, string>();

  (rules || []).forEach((r, idx) => {
    const rid = r.id || `rule_${idx}`;
    const cmdLow = String((r.then && r.then.cmd) || '').toLowerCase();
    if (cmdLow.startsWith('toggle_') || cmdLow.includes('toggle')) {
      errors.push(`Правило ${rid}: команда toggle_* запрещена (используйте только абсолютные идемпотентные команды).`);
    }
    if (r.then && r.then.setVar && r.ifGuard && String(r.ifGuard).includes('=')) {
      const varMatch = String(r.ifGuard).match(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*==/);
      const setKey = String(r.then.setVar).split('=')[0].trim();
      if (varMatch && setKey) {
        const fromK = varMatch[1];
        if (!edges.has(fromK)) edges.set(fromK, new Set());
        edges.get(fromK)!.add(setKey);
      }
    }
    const sig = `${(r.when && r.when.type) || ''}:${(r.when && r.when.value) || ''}|${(r.then && r.then.target) || ''}`;
    if (triggerTargetMap.has(sig) && triggerTargetMap.get(sig) !== cmdLow) {
      errors.push(`Конфликт правил на триггере ${sig}: противоречивые команды для одной цели.`);
    } else {
      triggerTargetMap.set(sig, cmdLow);
    }
  });

  const stateMap = new Map<string, number>();
  const dfs = (u: string): boolean => {
    stateMap.set(u, 1);
    for (const v of edges.get(u) || []) {
      if (stateMap.get(v) === 1) {
        errors.push(`Обнаружен цикл зависимостей переменных: ${u} -> ${v}`);
        return true;
      }
      if (!stateMap.get(v) && dfs(v)) return true;
    }
    stateMap.set(u, 2);
    return false;
  };
  for (const k of edges.keys()) {
    if (!stateMap.get(k)) dfs(k);
  }
  return { ok: errors.length === 0, errors };
}

export function evalRuleGuard(ifGuard: string | undefined, ctx: RuleEvalContext): boolean {
  const raw = String(ifGuard || '').trim();
  if (!raw) return true;
  const clauses = raw.split(/&&|\band\b/i).map((s) => s.trim()).filter(Boolean);
  for (const cl of clauses) {
    if (/^!ai_hold$/i.test(cl)) {
      if (ctx.showHold || ctx.controlMode === 'PAUSED') return false;
    } else if (/^armed$/i.test(cl)) {
      if (ctx.hwSafetyMode !== 'ARMED') return false;
    } else if (/^mode\s*==\s*(\w+)$/i.test(cl)) {
      const m = cl.match(/^mode\s*==\s*(\w+)$/i);
      const exp = m ? m[1].toUpperCase() : '';
      if (String(ctx.sessionMode || 'REHEARSAL').toUpperCase() !== exp) return false;
    } else if (/^([a-zA-Z_]\w*)\s*==\s*(.+)$/.test(cl)) {
      const m = cl.match(/^([a-zA-Z_]\w*)\s*==\s*(.+)$/);
      if (m && String(ctx.vars[m[1]] ?? '') !== m[2].trim().replace(/^['"]|['"]$/g, '')) {
        return false;
      }
    }
  }
  return true;
}

export function evaluateRulesPure(
  rules: AutomationRule[],
  whenType: string,
  whenValue: string | number,
  dryRun: boolean,
  ctx: RuleEvalContext
): RuleFireDecision[] {
  const decisions: RuleFireDecision[] = [];
  const now = ctx.nowMs ?? Date.now();

  for (const r of rules || []) {
    if (!r || !r.when || !r.then) continue;
    if (String(r.when.type) !== String(whenType)) continue;
    if (String(r.when.value || '') !== '' && String(r.when.value) !== String(whenValue)) continue;

    if (!evalRuleGuard(r.ifGuard, ctx)) {
      decisions.push({ ruleId: r.id, status: 'GUARD_FALSE', target: r.then.target, cmd: r.then.cmd, delayMs: 0, safetyClass: r.then.safetyClass || 'NORMAL' });
      continue;
    }
    const targetKey = String(r.then.target || '').toUpperCase();
    if (ctx.manualOverrideLock[targetKey] && ctx.manualOverrideLock[targetKey] > now) {
      decisions.push({ ruleId: r.id, status: 'SKIPPED_MANUAL_OVERRIDE_LOCK', target: r.then.target, cmd: r.then.cmd, delayMs: 0, safetyClass: r.then.safetyClass || 'NORMAL' });
      continue;
    }
    const cdMs = Number(r.then.cooldownMs ?? 2000);
    const lastRun = ctx.cooldownMap.get(r.id) || 0;
    if (!dryRun && now - lastRun < cdMs) {
      decisions.push({ ruleId: r.id, status: 'COOLDOWN', target: r.then.target, cmd: r.then.cmd, delayMs: 0, safetyClass: r.then.safetyClass || 'NORMAL' });
      continue;
    }
    const cmdLow = String(r.then.cmd || '').toLowerCase();
    if (cmdLow.startsWith('toggle_') || cmdLow.includes('toggle')) {
      decisions.push({ ruleId: r.id, status: 'BLOCKED_TOGGLE_FORBIDDEN', target: r.then.target, cmd: r.then.cmd, delayMs: 0, safetyClass: r.then.safetyClass || 'NORMAL' });
      continue;
    }

    if (r.then.setVar && r.then.setVar.includes('=') && !dryRun) {
      const [k, v] = r.then.setVar.split('=');
      ctx.vars[k.trim()] = v.trim();
    }
    if (!dryRun) {
      ctx.cooldownMap.set(r.id, now);
    }
    decisions.push({
      ruleId: r.id,
      status: dryRun ? 'DRY_RUN_WOULD_FIRE' : 'FIRED',
      target: r.then.target,
      cmd: r.then.cmd,
      execId: `rule:${r.id}:${now}`,
      delayMs: Number(r.then.delayMs || 0),
      safetyClass: r.then.safetyClass || 'NORMAL',
    });
  }
  return decisions;
}
