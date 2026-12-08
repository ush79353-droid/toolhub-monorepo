/**
 * Dice Roller engine — unbiased ints via crypto rejection sampling.
 */

import {
  DISCLAIMER,
  MAX_CHART_SIDES,
  MAX_HISTORY,
  MODEL_NOTE,
  emptyStatistics,
  type DiceHistoryEntry,
  type DiceRollResult,
  type DiceStatistics,
  type FaceFrequency,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export type RandomU32Source = () => number;

/** Crypto Uint32 when available; Math.random fallback for non-crypto environments. */
export function createCryptoU32Source(): RandomU32Source {
  if (
    typeof globalThis !== 'undefined' &&
    globalThis.crypto &&
    typeof globalThis.crypto.getRandomValues === 'function'
  ) {
    return () => {
      const buf = new Uint32Array(1);
      globalThis.crypto.getRandomValues(buf);
      return buf[0]!;
    };
  }
  return () => Math.floor(Math.random() * 0x100000000);
}

/**
 * Unbiased integer in [min, max] inclusive via rejection sampling.
 * Injectable `source` for deterministic tests.
 */
export function generateSecureRandomInt(
  min: number,
  max: number,
  source: RandomU32Source = createCryptoU32Source(),
): number {
  if (!Number.isInteger(min) || !Number.isInteger(max) || max < min) {
    throw new RangeError('generateSecureRandomInt: invalid range');
  }
  const range = max - min + 1;
  // Largest multiple of `range` that fits in Uint32 space
  const limit = Math.floor(0x100000000 / range) * range;
  let x = source();
  while (x >= limit) {
    x = source();
  }
  return min + (x % range);
}

export function rollSingleDie(
  sides: number,
  source: RandomU32Source = createCryptoU32Source(),
): number {
  return generateSecureRandomInt(1, sides, source);
}

export function rollMultipleDice(
  count: number,
  sides: number,
  source: RandomU32Source = createCryptoU32Source(),
): number[] {
  const faces: number[] = [];
  for (let i = 0; i < count; i += 1) {
    faces.push(rollSingleDie(sides, source));
  }
  return faces;
}

export function calculateDiceTotal(faces: readonly number[]): number {
  return faces.reduce((s, v) => s + v, 0);
}

export function calculateDiceAverage(faces: readonly number[]): number {
  if (faces.length === 0) return 0;
  return Math.round((calculateDiceTotal(faces) / faces.length) * 100) / 100;
}

export function buildRollResult(
  sides: number,
  faces: number[],
  rolledAt: number = Date.now(),
): DiceRollResult {
  const count = faces.length;
  return {
    sides,
    count,
    faces,
    total: calculateDiceTotal(faces),
    average: calculateDiceAverage(faces),
    minPossible: count * 1,
    maxPossible: count * sides,
    rolledAt,
  };
}

export function rollDice(
  count: number,
  sides: number,
  source: RandomU32Source = createCryptoU32Source(),
): DiceRollResult {
  return buildRollResult(sides, rollMultipleDice(count, sides, source));
}

let historySeq = 0;

export function createHistoryEntry(
  result: DiceRollResult,
  source: 'standard' | 'custom',
  rollNumber: number,
): DiceHistoryEntry {
  historySeq += 1;
  return {
    id: `roll-${result.rolledAt}-${historySeq}`,
    rollNumber,
    sides: result.sides,
    count: result.count,
    faces: [...result.faces],
    total: result.total,
    rolledAt: result.rolledAt,
    source,
  };
}

export function prependHistory(
  history: readonly DiceHistoryEntry[],
  entry: DiceHistoryEntry,
  max = MAX_HISTORY,
): DiceHistoryEntry[] {
  return [entry, ...history].slice(0, max);
}

export function calculateFaceFrequency(
  faces: readonly number[],
  sides: number,
): FaceFrequency[] {
  const counts = new Map<number, number>();
  for (let f = 1; f <= sides; f += 1) counts.set(f, 0);
  for (const face of faces) {
    counts.set(face, (counts.get(face) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([face, count]) => ({ face, count }));
}

export function calculateDiceStatistics(
  history: readonly DiceHistoryEntry[],
  sidesFilter?: number,
): DiceStatistics {
  const filtered =
    sidesFilter == null
      ? history
      : history.filter((h) => h.sides === sidesFilter);
  if (filtered.length === 0) return emptyStatistics();

  const allFaces = filtered.flatMap((h) => h.faces);
  const sides =
    sidesFilter ??
    filtered.reduce((m, h) => Math.max(m, h.sides), 1);

  const frequencies =
    sides <= MAX_CHART_SIDES
      ? calculateFaceFrequency(allFaces, sides)
      : (() => {
          // Compact: count observed faces only (large N)
          const map = new Map<number, number>();
          for (const f of allFaces) map.set(f, (map.get(f) ?? 0) + 1);
          return Array.from(map.entries())
            .sort((a, b) => a[0] - b[0])
            .slice(0, MAX_CHART_SIDES)
            .map(([face, count]) => ({ face, count }));
        })();

  let mostFrequent: number | null = null;
  let leastFrequent: number | null = null;
  if (frequencies.length > 0) {
    let maxC = -1;
    let minC = Number.POSITIVE_INFINITY;
    for (const row of frequencies) {
      if (row.count > maxC) {
        maxC = row.count;
        mostFrequent = row.face;
      }
      if (row.count < minC) {
        minC = row.count;
        leastFrequent = row.face;
      }
    }
  }

  return {
    totalRolls: filtered.length,
    totalFaces: allFaces.length,
    averageFace: calculateDiceAverage(allFaces),
    frequencies,
    mostFrequent,
    leastFrequent,
  };
}

export function formatRollSummary(
  result: DiceRollResult,
  pageUrl: string,
): string {
  return [
    `Dice (${result.count}×D${result.sides}): ${result.faces.join(', ')}`,
    `Total: ${result.total}`,
    `Average: ${result.average}`,
    pageUrl,
  ].join('\n');
}

export function formatHistoryLine(entry: DiceHistoryEntry): string {
  return `#${entry.rollNumber} D${entry.sides}×${entry.count}: ${entry.faces.join(', ')} = ${entry.total}`;
}
