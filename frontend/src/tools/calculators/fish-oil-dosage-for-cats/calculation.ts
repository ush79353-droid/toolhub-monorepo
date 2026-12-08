/**
 * Omni Fish Oil Dosage for Cats.
 * dose_mg = 40 × weight_kg (combined EPA+DHA teaching rate).
 * https://www.omnicalculator.com/biology/fish-oil-dosage-for-cats
 */

import type { FishOilDosageForCatsResult } from './types';

export const MG_PER_KG = 40;

export const SOURCE_NOTE =
  'Omni: fish oil dose (mg) = 40 × cat weight (kg); framed as combined EPA+DHA teaching rate.';

export const DISCLAIMER =
  'Educational estimate only — not a veterinary prescription. Confirm product EPA/DHA content and dose with a veterinarian before supplementing.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFishOilDosageForCats(input: {
  weightKg: number;
}): FishOilDosageForCatsResult {
  const { weightKg } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error("Cat's weight must be a positive number of kilograms.");
  }
  if (weightKg > 30) {
    throw new Error('Weight looks unusually high for a cat — check the value.');
  }

  const doseMg = weightKg * MG_PER_KG;
  return {
    weightKg: round(weightKg, 4),
    doseMg: round(doseMg, 2),
    interpretation: `≈ ${round(doseMg, 1)} mg/day of fish oil omega-3s (${MG_PER_KG} mg/kg × ${round(weightKg, 2)} kg).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
