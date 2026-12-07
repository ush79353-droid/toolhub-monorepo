/**
 * Piecewise cat ↔ human age (Omni / common veterinary chart).
 * 0–1y → 0–15 human; 1–2y → 15–24; after 2y → +4 human years per cat year.
 * Source: https://www.omnicalculator.com/biology/cat-age
 */

import type { CatAgeResult } from './types';

export const SOURCE_NOTE =
  'Omni cat chart: 1y≈15 human, 2y≈24, then +4 human years per cat year.';

export const DISCLAIMER =
  'Approximate chart for a typical indoor cat — breed and lifestyle vary.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function toYears(value: number, unit: 'years' | 'months'): number {
  return unit === 'months' ? value / 12 : value;
}

export function catYearsToHumanYears(catYears: number): number {
  if (!(catYears >= 0) || !Number.isFinite(catYears)) {
    throw new Error('Cat age must be a non-negative number.');
  }
  if (catYears <= 1) return catYears * 15;
  if (catYears <= 2) return 15 + (catYears - 1) * 9;
  return 24 + (catYears - 2) * 4;
}

export function humanYearsToCatYears(humanYears: number): number {
  if (!(humanYears >= 0) || !Number.isFinite(humanYears)) {
    throw new Error('Human age must be a non-negative number.');
  }
  if (humanYears <= 15) return humanYears / 15;
  if (humanYears <= 24) return 1 + (humanYears - 15) / 9;
  return 2 + (humanYears - 24) / 4;
}

export function calculateCatAge(input: {
  direction: 'cat_to_human' | 'human_to_cat';
  value: number;
  unit: 'years' | 'months';
}): CatAgeResult {
  const years = toYears(input.value, input.unit);
  let catYears: number;
  let humanYears: number;
  if (input.direction === 'cat_to_human') {
    catYears = years;
    humanYears = catYearsToHumanYears(catYears);
  } else {
    humanYears = years;
    catYears = humanYearsToCatYears(humanYears);
  }
  return {
    catYears: round(catYears, 6),
    humanYears: round(humanYears, 6),
    interpretation: `${round(catYears, 2)} cat years ≈ ${round(humanYears, 2)} human years.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
