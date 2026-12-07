/**
 * Feline Body Mass Index (FBMI) — Butterwick / Omni cat BMI.
 * FBMI = ((ribCage_cm / 0.7062) - leg_cm) / 0.9156 - leg_cm
 * Source: https://www.omnicalculator.com/biology/cat-bmi
 * Screening aid only — not a veterinary diagnosis.
 */

import type { CatBmiCategory, CatBmiResult, LengthUnit } from './types';

export const RIB_DIVISOR = 0.7062;
export const LEG_DIVISOR = 0.9156;
export const CM_PER_IN = 2.54;

export const SOURCE_NOTE =
  'Omni / Butterwick feline body mass index (FBMI); measurements in centimetres.';

export const DISCLAIMER =
  'Educational screening estimate only — not a veterinary diagnosis. Breed, age, and health affect ideal weight; confirm with a veterinarian.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function toCm(value: number, unit: LengthUnit): number {
  return unit === 'in' ? value * CM_PER_IN : value;
}

export function categorizeFbmi(fbmi: number): {
  category: CatBmiCategory;
  label: string;
} {
  if (fbmi < 15) return { category: 'underweight', label: 'Underweight' };
  if (fbmi < 30) return { category: 'normal', label: 'Normal weight' };
  if (fbmi < 42) return { category: 'overweight', label: 'Overweight' };
  return { category: 'obese', label: 'Obese' };
}

/** Compute FBMI from rib-cage circumference and lower-back-leg length in cm. */
export function calculateFbmiFromCm(ribCageCm: number, legCm: number): number {
  if (!(ribCageCm > 0) || !(legCm > 0) || !Number.isFinite(ribCageCm) || !Number.isFinite(legCm)) {
    throw new Error('Rib cage and leg length must be positive numbers.');
  }
  return (ribCageCm / RIB_DIVISOR - legCm) / LEG_DIVISOR - legCm;
}

export function calculateCatBmi(input: {
  ribCage: number;
  ribUnit: LengthUnit;
  legLength: number;
  legUnit: LengthUnit;
}): CatBmiResult {
  const ribCm = toCm(input.ribCage, input.ribUnit);
  const legCm = toCm(input.legLength, input.legUnit);
  const fbmiRaw = calculateFbmiFromCm(ribCm, legCm);
  const fbmi = round(fbmiRaw, 2);
  const { category, label } = categorizeFbmi(fbmi);

  return {
    fbmi,
    category,
    categoryLabel: label,
    interpretation: `FBMI ${fbmi} → ${label} (ranges: <15 underweight; 15–29.9 normal; 30–41.9 overweight; ≥42 obese).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
