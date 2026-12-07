/**
 * Cat chocolate toxicity — methylxanthine dose from chocolate type × grams / kg.
 * Thresholds: Omni Cat Chocolate Toxicity Calculator.
 * Concentrations: Merck Veterinary Manual methylxanthine table (+ % cocoa rule).
 * Sources:
 * https://www.omnicalculator.com/biology/cat-chocolate-toxicity
 * https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals
 * Emergency educational screen only — not a substitute for veterinary care.
 */

import { getChocolateType } from './chocolates';
import type {
  CatChocolateToxicityResult,
  ChocolateTypeId,
  ToxicityBand,
} from './types';

export const SOURCE_NOTE =
  'Omni dose thresholds; Merck methylxanthine concentrations (mg/g).';

export const DISCLAIMER =
  'Any chocolate ingestion warrants contacting a veterinarian or animal poison hotline. This screen does not replace emergency care. US ASPCA Animal Poison Control: (888) 426-4435 (fee may apply).';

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
  if (doseMgPerKg <= 55.01) {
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

export function calculateCatChocolateToxicity(input: {
  weightKg: number;
  chocolateTypeId: ChocolateTypeId;
  amountGrams: number;
}): CatChocolateToxicityResult {
  const { weightKg, amountGrams } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Cat weight must be a positive number (kg).');
  }
  if (!(amountGrams > 0) || !Number.isFinite(amountGrams)) {
    throw new Error('Amount eaten must be a positive number (g).');
  }

  const choc = getChocolateType(input.chocolateTypeId);
  const totalMg = choc.methylxanthinesMgPerG * amountGrams;
  const doseMgPerKg = totalMg / weightKg;
  const theobromineDoseMgPerKg =
    (totalMg * choc.theobromineFraction) / weightKg;
  const caffeineDoseMgPerKg = doseMgPerKg - theobromineDoseMgPerKg;
  const { band, prognosis } = classifyDose(doseMgPerKg);

  return {
    totalMethylxanthinesMg: round(totalMg, 2),
    doseMgPerKg: round(doseMgPerKg, 2),
    theobromineDoseMgPerKg: round(theobromineDoseMgPerKg, 2),
    caffeineDoseMgPerKg: round(caffeineDoseMgPerKg, 2),
    band,
    prognosis,
    interpretation: `${round(doseMgPerKg, 2)} mg/kg total methylxanthines from ${amountGrams} g ${choc.label}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
