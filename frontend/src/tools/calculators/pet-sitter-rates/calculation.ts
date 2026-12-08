/**
 * Omni Pet Sitter Rates Calculator.
 * rate = cost / (hours_sitting × days_of_care)
 * https://www.omnicalculator.com/biology/pet-sitter-rates
 */

import type { PetSitterRatesResult } from './types';

export const SOURCE_NOTE =
  'Omni: pet sitting rate (PKR/h) = total cost ÷ (hours per day × days of care).';

export const DISCLAIMER =
  'Educational rate estimate only — actual quotes vary by location and services.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePetSitterRates(input: {
  hoursSitting: number;
  daysOfCare: number;
  petSittingCost: number;
}): PetSitterRatesResult {
  const { hoursSitting, daysOfCare, petSittingCost } = input;
  if (!(hoursSitting > 0) || !(daysOfCare > 0)) {
    throw new Error('Hours and days of care must be positive.');
  }
  if (!(petSittingCost >= 0)) {
    throw new Error('Pet sitting cost must be non-negative.');
  }

  const petSittingRate = petSittingCost / (hoursSitting * daysOfCare);
  return {
    petSittingRate: round(petSittingRate, 4),
    interpretation: `Pet sitting rate ≈ ${round(petSittingRate, 2)} PKR/h.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
