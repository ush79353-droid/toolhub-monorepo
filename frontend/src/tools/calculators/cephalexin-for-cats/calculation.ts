/**
 * Educational cephalexin dose estimate for cats (Omni + MSD Manual range).
 * Single dose = weight_kg × dose_base_mg/kg (default 15; typical 15–35).
 * Daily = single × 2 (q12h teaching assumption — not a prescribed frequency).
 * Liquid 125 mg/5 mL → 25 mg/mL; Liquid 250 mg/5 mL → 50 mg/mL.
 * https://www.omnicalculator.com/biology/cephalexin-for-cats-dosage
 * MSD Manual Veterinary: Cephalosporins and Cephamycins Use in Animals (Mercer).
 */

import type {
  CephalexinCatsDrugType,
  CephalexinForCatsResult,
} from './types';

export const KG_PER_LB = 0.45359237;
export const DOSES_PER_DAY = 2;
export const DEFAULT_DOSE_MG_PER_KG = 15;
export const MIN_DOSE_MG_PER_KG = 15;
export const MAX_DOSE_MG_PER_KG = 35;

export const DRUG_OPTIONS: ReadonlyArray<{
  id: CephalexinCatsDrugType;
  label: string;
  kind: 'liquid' | 'solid';
  strengthMg: number;
  volumeMl?: number;
}> = [
  { id: 'tablets_250', label: 'Tablets (250 mg)', kind: 'solid', strengthMg: 250 },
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
  'Omni/MSD teaching range typically 15–35 mg/kg per dose; calculator default 15 mg/kg; ×2/day for daily total. Liquid strengths 125 or 250 mg/5 mL.';

export const DISCLAIMER =
  'Educational only — not a veterinary prescription. Cephalexin requires a veterinarian. Do not start, stop, or change antibiotics without professional guidance. Seek urgent care for allergy signs (facial swelling, hives, breathing difficulty).';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function weightToKg(weight: number, unit: 'kg' | 'lb'): number {
  return unit === 'lb' ? weight * KG_PER_LB : weight;
}

export function calculateCephalexinForCats(input: {
  weightKg: number;
  doseBaseMgPerKg: number;
  drugType: CephalexinCatsDrugType;
}): CephalexinForCatsResult {
  const { weightKg, doseBaseMgPerKg, drugType } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Cat weight must be a positive number.');
  }
  if (!(doseBaseMgPerKg > 0) || !Number.isFinite(doseBaseMgPerKg)) {
    throw new Error('Dose base must be a positive number (mg/kg).');
  }

  const drug = DRUG_OPTIONS.find((d) => d.id === drugType);
  if (!drug) {
    throw new Error('Unknown drug type.');
  }

  const amountPerDoseMg = weightKg * doseBaseMgPerKg;
  const dailyDosageMg = amountPerDoseMg * DOSES_PER_DAY;

  let medicinePerDose: number;
  let medicineUnit: 'mL' | 'tablets';
  let medicineLabel: string;

  if (drug.kind === 'liquid' && drug.volumeMl) {
    const mgPerMl = drug.strengthMg / drug.volumeMl;
    medicinePerDose = amountPerDoseMg / mgPerMl;
    medicineUnit = 'mL';
    medicineLabel = drug.label;
  } else {
    medicinePerDose = amountPerDoseMg / drug.strengthMg;
    medicineUnit = 'tablets';
    medicineLabel = drug.label;
  }
  const medicinePerDay = medicinePerDose * DOSES_PER_DAY;

  let rangeWarning: string | null = null;
  if (
    doseBaseMgPerKg < MIN_DOSE_MG_PER_KG ||
    doseBaseMgPerKg > MAX_DOSE_MG_PER_KG
  ) {
    rangeWarning = `Dose base ${round(doseBaseMgPerKg, 2)} mg/kg is outside the common MSD/Omni teaching range of ${MIN_DOSE_MG_PER_KG}–${MAX_DOSE_MG_PER_KG} mg/kg per dose.`;
  }

  return {
    weightKg: round(weightKg, 6),
    doseBaseMgPerKg: round(doseBaseMgPerKg, 4),
    amountPerDoseMg: round(amountPerDoseMg, 4),
    dailyDosageMg: round(dailyDosageMg, 4),
    medicinePerDose: round(medicinePerDose, 4),
    medicinePerDay: round(medicinePerDay, 4),
    medicineUnit,
    medicineLabel,
    rangeWarning,
    interpretation: `≈ ${round(amountPerDoseMg, 2)} mg per dose; ≈ ${round(dailyDosageMg, 2)} mg/day (×${DOSES_PER_DAY}). ${medicineLabel}: ≈ ${round(medicinePerDose, 2)} ${medicineUnit}/dose.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
