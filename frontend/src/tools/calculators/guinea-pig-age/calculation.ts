/**
 * Omni Guinea Pig Age → human years (get_age).
 * if age==0 → 0
 * else if age≤2 → age×6+8
 * else if age≥20 → age×2+20
 * else → age×3+14
 * https://www.omnicalculator.com/biology/guinea-pig-age
 */

import type { GuineaPigAgeResult } from './types';

export const SOURCE_NOTE =
  'Omni get_age: ≤2y → ×6+8; 2–20y → ×3+14; ≥20y → ×2+20 (guinea-pig years).';

export const DISCLAIMER =
  'Fun comparison only — not a veterinary lifespan or health assessment.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

/** Omni customJs get_age(pig_age years). */
export function guineaPigYearsToHuman(pigAgeYears: number): number {
  if (!(pigAgeYears >= 0) || !Number.isFinite(pigAgeYears)) {
    throw new Error('Guinea pig age must be a non-negative number.');
  }
  if (pigAgeYears === 0) return 0;
  if (pigAgeYears <= 2) return pigAgeYears * 6 + 8;
  if (pigAgeYears >= 20) return pigAgeYears * 2 + 20;
  return pigAgeYears * 3 + 14;
}

export function calculateGuineaPigAge(input: {
  pigAgeYears: number;
}): GuineaPigAgeResult {
  const { pigAgeYears } = input;
  if (!(pigAgeYears >= 0) || !Number.isFinite(pigAgeYears)) {
    throw new Error('Guinea pig age must be a non-negative number.');
  }
  if (pigAgeYears > 40) {
    throw new Error('Age looks unusually high for a guinea pig — check units.');
  }
  const humanAgeYears = guineaPigYearsToHuman(pigAgeYears);
  return {
    pigAgeYears: round(pigAgeYears, 4),
    humanAgeYears: round(humanAgeYears, 2),
    interpretation: `${round(pigAgeYears, 2)} guinea-pig years ≈ ${round(humanAgeYears, 1)} human years.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
