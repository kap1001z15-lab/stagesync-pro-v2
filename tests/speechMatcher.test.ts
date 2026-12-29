import { describe, expect, it } from 'vitest';
import {
  normalizeText,
  tokenize,
  collapseStutters,
  buildIdfTable,
  pickBestLineCandidate,
  updateSpeakingRateWps,
} from '../src/core/speechMatcher';
import type { ScriptLine } from '../src/core/types';

describe('speechMatcher module', () => {
  const script: ScriptLine[] = [
    { id: 0, text: 'Начало спектакля', isHeader: true },
    { id: 1, text: 'Открывается занавес и бежит эльф Фрол с волшебными свитками' },
    { id: 2, text: 'Здравствуйте ребята сегодня мы ищем волшебный навигатор Деда Мороза' },
    { id: 3, text: 'А вот и она наша звезда инстаграмма эльф Ванда' },
    { id: 4, text: 'В Новый год принято дарить друзьям тепло и добрые подарки' },
  ];

  it('normalizes yo->e, strips punctuation, removes stopwords, and collapses stutters', () => {
    expect(normalizeText('Ёлка, наряжайся!')).toBe('елка наряжайся');
    expect(tokenize('И вот она, наша звезда инстаграмма!')).toEqual(['наша', 'звезда', 'инстаграмма']);
    expect(collapseStutters('ребята ребята сегодня сегодня')).toBe('ребята сегодня');
  });

  it('matches noisy/improv speech to the correct cue using IDF weighting', () => {
    const idf = buildIdfTable(script);
    const best = pickBestLineCandidate('здравствуйте ребята ищем волшебный навигатор дед мороз', script, 1, idf);
    expect(best).not.toBeNull();
    expect(best!.lineId).toBe(2);
    expect(best!.score).toBeGreaterThan(0.55);
  });

  it('supports backward recovery and respects allowBackward=false', () => {
    const idf = buildIdfTable(script);
    const backAllowed = pickBestLineCandidate('звезда инстаграмма ванда', script, 4, idf, {}, { allowBackward: true });
    expect(backAllowed?.lineId).toBe(3);

    const backBlocked = pickBestLineCandidate('звезда инстаграмма ванда', script, 4, idf, {}, { allowBackward: false });
    expect(backBlocked?.lineId).not.toBe(3);
  });

  it('adapts live speaking rate smoothly within safe bounds', () => {
    const faster = updateSpeakingRateWps(2.5, 12, 3.0);
    expect(faster).toBeGreaterThan(2.5);
    expect(faster).toBeLessThanOrEqual(5.5);

    const slower = updateSpeakingRateWps(2.5, 3, 3.0);
    expect(slower).toBeLessThan(2.5);
    expect(slower).toBeGreaterThanOrEqual(1.0);
  });
});
