/**
 * Dog chocolate toxicity (Omni).
 * dose_mg_per_kg = (mg_per_g × grams) / weight_kg
 * Bands: <15.01; <34.02; <45; <55.01; ≥55.01 (Omni UI conditions).
 * Concentrations: Omni chocolate dataset.
 * https://www.omnicalculator.com/biology/dog-chocolate-toxicity
 */

import { getDogChocolateType } from './chocolates';
import type {
  DogChocolateToxicityResult,
  ToxicityBand,
} from './types';
import type { DogChocolateTypeId } from './chocolates';

export const SOURCE_NOTE =
  'Omni dog chocolate toxicity: dose=(mg/g×g)/kg; bands 15.01 / 34.02 / 45 / 55.01.';

export const DISCLAIMER =
  'Emergency educational screen only — not a veterinary diagnosis. Contact a veterinarian or animal poison hotline immediately for any chocolate ingestion. US ASPCA APCC: (888) 426-4435 (fee may apply).';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function classifyDose(doseMgPerKg: number): {
  band: ToxicityBand;
  prognosis: string;
} {
  if (doseMgPerKg < 15.01) {
    return {
      band: 'likely_ok',
      prognosis: 'Likely low risk on this estimate — still monitor and call a vet if unsure.',
    };
  }
  if (doseMgPerKg < 34.02) {
    return {
      band: 'gi_signs',
      prognosis: 'Possible vomiting/diarrhea risk — contact a veterinarian promptly.',
    };
  }
  if (doseMgPerKg < 45) {
    return {
      band: 'tachyarrhythmia',
      prognosis: 'Possible tachyarrhythmia risk — seek veterinary care now.',
    };
  }
  if (doseMgPerKg < 55.01) {
    return {
      band: 'seizures',
      prognosis: 'Possible tremors/seizures — emergency veterinary care.',
    };
  }
  return {
    band: 'potentially_lethal',
    prognosis: 'Potentially life-threatening dose range — emergency care immediately.',
  };
}

export function calculateDogChocolateToxicity(input: {
  weightKg: number;
  chocolateTypeId: DogChocolateTypeId;
  amountGrams: number;
}): DogChocolateToxicityResult {
  if (!(input.weightKg > 0) || !Number.isFinite(input.weightKg)) {
    throw new Error("Dog weight must be a positive number (kg).");
  }
  if (!(input.amountGrams > 0) || !Number.isFinite(input.amountGrams)) {
    throw new Error('Amount eaten must be a positive number (g).');
  }
  const choc = getDogChocolateType(input.chocolateTypeId);
  const totalMg = choc.methylxanthinesMgPerG * input.amountGrams;
  const doseMgPerKg = totalMg / input.weightKg;
  const { band, prognosis } = classifyDose(doseMgPerKg);
  return {
    totalMethylxanthinesMg: round(totalMg, 2),
    doseMgPerKg: round(doseMgPerKg, 2),
    band,
    prognosis,
    interpretation: `${round(doseMgPerKg, 2)} mg/kg from ${input.amountGrams} g ${choc.label} (${round(totalMg, 1)} mg total).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
