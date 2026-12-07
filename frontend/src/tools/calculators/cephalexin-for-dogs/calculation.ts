/**
 * Educational cephalexin dose estimate for dogs (Omni / NOAH teaching).
 * Single dose = 15 mg/kg; daily = ×2 (q12h teaching assumption).
 * https://www.omnicalculator.com/biology/cephalexin-for-dogs-dosage
 */

import type {
  CephalexinDogsDrugType,
  CephalexinForDogsResult,
} from './types';

export const KG_PER_LB = 0.45359237;
export const DOSE_MG_PER_KG = 15;
export const DOSES_PER_DAY = 2;

export const DRUG_OPTIONS: ReadonlyArray<{
  id: CephalexinDogsDrugType;
  label: string;
  kind: 'liquid' | 'solid';
  strengthMg: number;
  volumeMl?: number;
}> = [
  { id: 'tablets_250', label: 'Tablets (250 mg)', kind: 'solid', strengthMg: 250 },
  { id: 'tablets_500', label: 'Tablets (500 mg)', kind: 'solid', strengthMg: 500 },
  {
    id: 'chewable_75',
    label: 'Chewable tablets (75 mg)',
    kind: 'solid',
    strengthMg: 75,
  },
  {
    id: 'chewable_150',
    label: 'Chewable tablets (150 mg)',
    kind: 'solid',
    strengthMg: 150,
  },
  {
    id: 'chewable_300',
    label: 'Chewable tablets (300 mg)',
    kind: 'solid',
    strengthMg: 300,
  },
  {
    id: 'liquid_125',
    label: 'Liquid (125 mg/5 mL)',
    kind: 'liquid',
    strengthMg: 125,
    volumeMl: 5,
  },
  {
    id: 'liquid_250',
    label: 'Liquid (250 mg/5 mL)',
    kind: 'liquid',
    strengthMg: 250,
    volumeMl: 5,
  },
];

export const SOURCE_NOTE =
  'Omni/NOAH teaching single dose 15 mg/kg; daily total assumes 2 doses. Not a prescription.';

export const DISCLAIMER =
  'Educational only — not a veterinary prescription. Never give human antibiotics without a veterinarian. Seek urgent care for allergy signs (breathing difficulty, swelling, collapse).';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function weightToKg(weight: number, unit: 'kg' | 'lb'): number {
  return unit === 'lb' ? weight * KG_PER_LB : weight;
}

export function calculateCephalexinForDogs(input: {
  weightKg: number;
  drugType: CephalexinDogsDrugType;
}): CephalexinForDogsResult {
  const { weightKg, drugType } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Dog weight must be a positive number.');
  }

  const drug = DRUG_OPTIONS.find((d) => d.id === drugType);
  if (!drug) {
    throw new Error('Unknown drug type.');
  }

  const amountPerDoseMg = weightKg * DOSE_MG_PER_KG;
  const dailyDosageMg = amountPerDoseMg * DOSES_PER_DAY;

  let medicinePerDose: number;
  let medicineUnit: 'mL' | 'tablets';

  if (drug.kind === 'liquid' && drug.volumeMl) {
    medicinePerDose = amountPerDoseMg / (drug.strengthMg / drug.volumeMl);
    medicineUnit = 'mL';
  } else {
    medicinePerDose = amountPerDoseMg / drug.strengthMg;
    medicineUnit = 'tablets';
  }

  return {
    weightKg: round(weightKg, 6),
    amountPerDoseMg: round(amountPerDoseMg, 4),
    dailyDosageMg: round(dailyDosageMg, 4),
    medicinePerDose: round(medicinePerDose, 4),
    medicinePerDay: round(medicinePerDose * DOSES_PER_DAY, 4),
    medicineUnit,
    medicineLabel: drug.label,
    interpretation: `≈ ${round(amountPerDoseMg, 2)} mg per dose (15 mg/kg); ≈ ${round(dailyDosageMg, 2)} mg/day. ${drug.label}: ≈ ${round(medicinePerDose, 2)} ${medicineUnit}/dose (partial tablets are not automatically safe).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
