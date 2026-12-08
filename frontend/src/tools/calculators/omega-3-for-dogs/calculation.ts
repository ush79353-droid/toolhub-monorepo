/**
 * Omni Omega-3 for Dogs Calculator.
 * total_dose_mg = (weight_kg ^ 0.75) × dose_mg_per_kg^0.75
 * Purpose doses from Omni dataset (NRC 30 … custom).
 * https://www.omnicalculator.com/biology/omega-3-for-dogs
 */

import type { Omega3DogPurpose, Omega3ForDogsResult } from './types';
import { OMEGA3_PURPOSE_DOSE_MG } from './types';

export const SOURCE_NOTE =
  'Omni: total EPA+DHA-style omega-3 mg = (BW_kg^0.75) × purpose mg per metabolic kg.';

export const DISCLAIMER =
  'Educational estimate only — not a veterinary prescription. Confirm EPA+DHA product labeling and contraindications with a veterinarian.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function resolveDoseMgPerKg075(
  purpose: Omega3DogPurpose,
  customDoseMg: number,
): number {
  if (purpose === 'custom') return customDoseMg;
  return OMEGA3_PURPOSE_DOSE_MG[purpose];
}

export function calculateOmega3ForDogs(input: {
  weightKg: number;
  purpose: Omega3DogPurpose;
  customDoseMg: number;
}): Omega3ForDogsResult {
  const { weightKg, purpose, customDoseMg } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Dog weight must be a positive number of kilograms.');
  }
  const doseMgPerKg075 = resolveDoseMgPerKg075(purpose, customDoseMg);
  if (!(doseMgPerKg075 >= 0) || !Number.isFinite(doseMgPerKg075)) {
    throw new Error('Dose (mg per kg^0.75) must be non-negative.');
  }

  const metabolicWeightKg075 = weightKg ** 0.75;
  const totalDoseMg = metabolicWeightKg075 * doseMgPerKg075;

  return {
    metabolicWeightKg075: round(metabolicWeightKg075, 6),
    doseMgPerKg075: round(doseMgPerKg075, 4),
    totalDoseMg: round(totalDoseMg, 4),
    interpretation: `Total omega-3 ≈ ${round(totalDoseMg, 2)} mg (${doseMgPerKg075} mg × ${round(metabolicWeightKg075, 3)} kg^0.75).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
