import type { ScriptLine } from './types';

export const STOP_WORDS_RU_EN = new Set<string>([
  'и','в','во','не','что','он','на','я','с','со','как','а','то','все','она','так','его','но','да',
  'ты','к','у','же','вы','за','бы','по','только','ее','мне','было','вот','от','меня','еще','нет',
  'о','из','ему','теперь','когда','даже','ну','вдруг','ли','если','уже','или','ни','быть','был',
  'него','до','вас','нибудь','опять','уж','вам','ведь','там','потом','себя','ничего','ей','может',
  'они','тут','где','есть','надо','ней','для','мы','тебя','их','чем','была','сам','чтоб','без',
  'будто','чего','раз','тоже','себе','под','будет','ж','тогда','кто','этот','того','потому','этого',
  'какой','совсем','ним','здесь','этом','один','почти','мой','тем','чтобы','нее','сейчас','были',
  'куда','зачем','всех','никогда','можно','при','наконец','два','об','другой','хоть','после','над',
  'больше','тот','через','эти','нас','про','всего','них','какая','много','разве','три','эту','моя',
  'впрочем','хорошо','свою','этой','перед','иногда','лучше','чуть','том','нельзя','такой','им',
  'более','всегда','конечно','всю','между','the','and','for','with','that','this','are','was','you',
  'not','but','from','have','has','had','your','our','all','can','will','one','two',
]);

export function normalizeText(str: string): string {
  return String(str || '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(str: string, stopWords: Set<string> = STOP_WORDS_RU_EN): string[] {
  return normalizeText(str)
    .split(' ')
    .filter((w) => w.length >= 2 && !stopWords.has(w));
}

export function collapseStutters(phrase: string): string {
  const parts = String(phrase || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return parts.join(' ');
  const out: string[] = [parts[0]];
  for (let i = 1; i < parts.length; i++) {
    if (normalizeText(parts[i]) !== normalizeText(parts[i - 1])) {
      out.push(parts[i]);
    }
  }
  return out.join(' ');
}

export function phoneticRu(word: string): string {
  return String(word || '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/([а-яa-z])\1+/g, '$1')
    .replace(/б/g, 'п')
    .replace(/в/g, 'ф')
    .replace(/г/g, 'к')
    .replace(/д/g, 'т')
    .replace(/ж/g, 'ш')
    .replace(/з/g, 'с')
    .replace(/о/g, 'а')
    .replace(/[ея]/g, 'и');
}

export function levenshteinSmall(a: string, b: string): number {
  if (a === b) return 0;
  const al = a.length;
  const bl = b.length;
  if (Math.abs(al - bl) > 2) return 99;
  const dp: number[] = Array.from({ length: al + 1 }, (_, i) => i);
  for (let j = 1; j <= bl; j++) {
    let prev = dp[0];
    dp[0] = j;
    for (let i = 1; i <= al; i++) {
      const tmp = dp[i];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i] = Math.min(dp[i] + 1, dp[i - 1] + 1, prev + cost);
      prev = tmp;
    }
  }
  return dp[al];
}

export function tokensRoughlyMatch(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length >= 4 && b.length >= 4 && a.slice(0, 4) === b.slice(0, 4)) return true;
  const pa = phoneticRu(a);
  const pb = phoneticRu(b);
  if (pa === pb) return true;
  if (a.length >= 4 && b.length >= 4) {
    const maxDist = Math.min(a.length, b.length) >= 6 ? 2 : 1;
    if (levenshteinSmall(pa, pb) <= maxDist) return true;
  }
  return false;
}

export function buildIdfTable(lines: ScriptLine[]): Map<string, number> {
  const df = new Map<string, number>();
  const valid = (lines || []).filter((l) => l && !l.isHeader);
  const n = Math.max(1, valid.length);
  for (const line of valid) {
    const uniq = new Set(line._tokens || tokenize(line.text));
    for (const tok of uniq) {
      df.set(tok, (df.get(tok) || 0) + 1);
    }
  }
  const idf = new Map<string, number>();
  for (const [tok, count] of df.entries()) {
    idf.set(tok, Math.log((n + 1) / (count + 0.5)) + 1.0);
  }
  return idf;
}

export function scoreOverlapWeighted(
  heardTokens: string[],
  lineTokens: string[],
  idfTable?: Map<string, number>,
  aliases: string[] = []
): number {
  if (!heardTokens.length || !lineTokens.length) return 0;
  const targetTokens = aliases.length ? [...lineTokens, ...aliases] : lineTokens;
  let totalWeight = 0;
  let matchedWeight = 0;
  const used = new Set<number>();

  for (const lt of lineTokens) {
    const w = idfTable ? (idfTable.get(lt) || 1.0) : 1.0;
    totalWeight += w;
    for (let j = 0; j < heardTokens.length; j++) {
      if (used.has(j)) continue;
      if (tokensRoughlyMatch(lt, heardTokens[j])) {
        matchedWeight += w;
        used.add(j);
        break;
      }
    }
  }

  // Bonus for learned room context aliases (smaller weight so they boost without causing false jumps)
  if (aliases.length) {
    let aliasHits = 0;
    for (const al of aliases) {
      if (heardTokens.some((ht) => tokensRoughlyMatch(al, ht))) aliasHits++;
    }
    matchedWeight += Math.min(2, aliasHits) * 0.65;
  }

  // Coverage of heard words prevents short generic lines from winning over exact long lines
  let heardHits = 0;
  for (const ht of heardTokens) {
    if (targetTokens.some((tt) => tokensRoughlyMatch(tt, ht))) heardHits++;
  }
  const lineCoverage = totalWeight > 0 ? matchedWeight / totalWeight : 0;
  const heardPrecision = heardTokens.length > 0 ? heardHits / heardTokens.length : 0;
  return Math.min(1.0, 0.72 * lineCoverage + 0.28 * heardPrecision);
}

export function pickBestLineCandidate(
  heardPhrase: string,
  candidates: ScriptLine[],
  currentIdx: number,
  idfTable?: Map<string, number>,
  contextAliases: Record<number, string[]> = {},
  options: { allowBackward?: boolean; maxForwardJump?: number } = {}
): { lineId: number; score: number; delta: number } | null {
  const cleaned = collapseStutters(heardPhrase);
  const heardTokens = tokenize(cleaned);
  if (!heardTokens.length || !candidates.length) return null;
  const allowBackward = options.allowBackward !== false;
  const maxForwardJump = options.maxForwardJump ?? 6;

  let best: { lineId: number; score: number; delta: number } | null = null;
  for (let i = 0; i < candidates.length; i++) {
    const line = candidates[i];
    if (!line || line.isHeader) continue;
    const delta = i - currentIdx;
    if (!allowBackward && delta < 0) continue;
    if (delta > maxForwardJump) continue;
    const lineTokens = line._tokens || tokenize(line.text);
    const aliases = contextAliases[line.id] || [];
    let sc = scoreOverlapWeighted(heardTokens, lineTokens, idfTable, aliases);
    // Gentle forward bias: next cue (delta === 1) gets +0.04, current (0) +0.02
    if (delta === 1) sc = Math.min(1, sc + 0.04);
    else if (delta === 0) sc = Math.min(1, sc + 0.02);
    else if (delta < 0) sc = Math.max(0, sc - 0.06);
    if (!best || sc > best.score) {
      best = { lineId: line.id, score: sc, delta };
    }
  }
  return best;
}

export function updateSpeakingRateWps(prevWps: number, wordsAdvanced: number, elapsedSec: number): number {
  const safePrev = Number.isFinite(prevWps) && prevWps > 0 ? prevWps : 2.5;
  if (elapsedSec <= 0.4 || wordsAdvanced <= 0) return safePrev;
  const inst = Math.max(1.0, Math.min(5.5, wordsAdvanced / elapsedSec));
  return Number((safePrev * 0.7 + inst * 0.3).toFixed(2));
}
