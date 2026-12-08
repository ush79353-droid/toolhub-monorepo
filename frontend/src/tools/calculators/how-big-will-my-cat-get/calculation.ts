/**
 * Omni How Big Will My Cat Get.
 * final_size_kg = (weight_kg / age_weeks) × 32
 * https://www.omnicalculator.com/biology/how-big-will-my-cat-get
 */

import type { HowBigWillMyCatGetResult } from './types';

export const GROWTH_FACTOR = 32;

export const SOURCE_NOTE =
  'Omni: adult weight ≈ (current kg ÷ age in weeks) × 32.';

export const DISCLAIMER =
  'Rough kitten growth estimate only — breed, sex, and nutrition change adult size. Not a veterinary assessment.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateHowBigWillMyCatGet(input: {
  ageWeeks: number;
  weightKg: number;
}): HowBigWillMyCatGetResult {
  const { ageWeeks, weightKg } = input;
  if (!(ageWeeks > 0) || !Number.isFinite(ageWeeks)) {
    throw new Error("Kitten's age must be a positive number of weeks.");
  }
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Weight must be a positive number of kilograms.');
  }
  if (ageWeeks > 52) {
    throw new Error('This estimate is intended for growing kittens (≤52 weeks).');
  }

  const finalSizeKg = (weightKg / ageWeeks) * GROWTH_FACTOR;
  return {
    ageWeeks: round(ageWeeks, 4),
    weightKg: round(weightKg, 4),
    finalSizeKg: round(finalSizeKg, 2),
    interpretation: `Projected adult size ≈ ${round(finalSizeKg, 2)} kg from ${round(weightKg, 2)} kg at ${round(ageWeeks, 1)} weeks.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
