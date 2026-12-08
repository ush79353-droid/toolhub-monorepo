/**
 * Love Calculator — pure deterministic entertainment scoring.
 */

import { DISCLAIMER, MODEL_NOTE, type LoveResult } from './types';

export { DISCLAIMER, MODEL_NOTE };

export function normalizeName(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Order-independent deterministic score in 0–100.
 * Same names (reversed) always produce the same percentage.
 */
export function calculateLoveScore(name1: string, name2: string): number {
  const names = [normalizeName(name1), normalizeName(name2)].sort();
  const input = names.join('|');
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash % 101;
}

export function getLoveResultMessage(score: number): {
  band: LoveResult['band'];
  headline: string;
  message: string;
} {
  if (score >= 90) {
    return {
      band: 'perfect',
      headline: 'Perfect Match!',
      message:
        'Your names have generated an amazing compatibility score. Enjoy this playful result!',
    };
  }
  if (score >= 75) {
    return {
      band: 'strong',
      headline: 'Strong Connection!',
      message:
        'A lovely score. Keep building your connection through communication and understanding.',
    };
  }
  if (score >= 50) {
    return {
      band: 'promising',
      headline: 'Promising Match!',
      message:
        'There is room for fun, discovery, and getting to know each other.',
    };
  }
  if (score >= 25) {
    return {
      band: 'unique',
      headline: 'A Unique Combination!',
      message:
        'Every relationship is different. A percentage cannot define your connection.',
    };
  }
  return {
    band: 'unexpected',
    headline: 'Unexpected Match!',
    message:
      'Remember, real love is about much more than a calculator result.',
  };
}

export function formatLoveResult(result: LoveResult): string {
  return `${result.name1} & ${result.name2}: ${result.score}% — ${result.headline}`;
}

export function buildLoveResult(name1: string, name2: string): LoveResult | null {
  const n1 = normalizeName(name1);
  const n2 = normalizeName(name2);
  if (!n1 || !n2) return null;
  const score = calculateLoveScore(n1, n2);
  const msg = getLoveResultMessage(score);
  const display1 = name1.trim().replace(/\s+/g, ' ');
  const display2 = name2.trim().replace(/\s+/g, ' ');
  return {
    name1: display1,
    name2: display2,
    score,
    band: msg.band,
    headline: msg.headline,
    message: msg.message,
    summaryText: formatLoveResult({
      name1: display1,
      name2: display2,
      score,
      band: msg.band,
      headline: msg.headline,
      message: msg.message,
      summaryText: '',
    }),
  };
}

export function formatResultSummary(result: LoveResult, pageUrl: string): string {
  return `${formatLoveResult(result)}\n${pageUrl}`;
}
