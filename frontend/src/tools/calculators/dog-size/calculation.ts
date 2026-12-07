/**
 * Omni Dog Size / adult weight estimate.
 * adult_kg = (puppy_weight_kg / age_weeks) × 52
 * Band: 90%–110% of that estimate.
 * https://www.omnicalculator.com/biology/dog-size
 */

import type { DogSizeResult } from './types';

export const WEEKS_PER_YEAR = 52;
export const BAND_LOW = 0.9;
export const BAND_HIGH = 1.1;

export const SOURCE_NOTE =
  'Omni: adult weight ≈ (current kg ÷ age in weeks) × 52; show ±10% band.';

export const DISCLAIMER =
  'Rough growth estimate only — breed, sex, and nutrition change outcomes. Confirm with a veterinarian.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDogSize(input: {
  ageWeeks: number;
  weightKg: number;
}): DogSizeResult {
  const { ageWeeks, weightKg } = input;
  if (!(ageWeeks > 0) || !Number.isFinite(ageWeeks)) {
    throw new Error('Puppy age must be a positive number of weeks.');
  }
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Puppy weight must be a positive number of kilograms.');
  }

  const adultWeightKg = (weightKg / ageWeeks) * WEEKS_PER_YEAR;
  const adultWeightLowKg = adultWeightKg * BAND_LOW;
  const adultWeightHighKg = adultWeightKg * BAND_HIGH;

  return {
    ageWeeks: round(ageWeeks, 6),
    weightKg: round(weightKg, 6),
    adultWeightKg: round(adultWeightKg, 4),
    adultWeightLowKg: round(adultWeightLowKg, 4),
    adultWeightHighKg: round(adultWeightHighKg, 4),
    interpretation: `Estimated adult weight ≈ ${round(adultWeightKg, 2)} kg (about ${round(adultWeightLowKg, 2)}–${round(adultWeightHighKg, 2)} kg).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
