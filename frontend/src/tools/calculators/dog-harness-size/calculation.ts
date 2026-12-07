/**
 * Omni Dog Harness Size (customJs chart in lb / inches).
 * Inputs accepted as kg / cm; converted for the chart, results converted back.
 * https://www.omnicalculator.com/biology/dog-harness-size
 */

import type { DogHarnessSizeResult } from './types';

export const SOURCE_NOTE =
  'Omni harness chart (weight lb ↔ chest girth in); displayed in kg/cm.';

export const DISCLAIMER =
  'Chart estimate for typical harness lines — always check the manufacturer’s size table and fit.';

const LB_PER_KG = 2.2046226218;
const CM_PER_IN = 2.54;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

/** Omni get_minWeight(girth_in) → lb */
export function getMinWeightLb(girthIn: number): number {
  if (girthIn < 8) return 0;
  if (girthIn < 9) return 0;
  if (girthIn <= 10) return 0;
  if (girthIn < 13) return 5;
  if (girthIn <= 15) return 5;
  if (girthIn < 18) return 10;
  if (girthIn < 22) return 10;
  if (girthIn <= 23) return 10;
  if (girthIn < 28) return 25;
  if (girthIn <= 29) return 25;
  if (girthIn <= 39) return 55;
  if (girthIn <= 48) return 75;
  return 75;
}

/** Omni get_maxWeight(girth_in) → lb */
export function getMaxWeightLb(girthIn: number): number {
  if (girthIn < 8) return 0;
  if (girthIn < 9) return 5;
  if (girthIn <= 10) return 10;
  if (girthIn < 13) return 10;
  if (girthIn <= 15) return 25;
  if (girthIn < 18) return 25;
  if (girthIn < 22) return 55;
  if (girthIn <= 23) return 75;
  if (girthIn < 28) return 75;
  if (girthIn <= 29) return 343;
  if (girthIn <= 39) return 343;
  if (girthIn <= 48) return 343;
  return 343;
}

/** Omni get_minGirth(weight_lb) → in */
export function getMinGirthIn(weightLb: number): number {
  if (weightLb > 0 && weightLb < 5) return 8;
  if (weightLb === 5) return 8;
  if (weightLb > 5 && weightLb < 10) return 9;
  if (weightLb === 10) return 9;
  if (weightLb > 10 && weightLb < 25) return 13;
  if (weightLb === 25) return 13;
  if (weightLb > 25 && weightLb < 55) return 18;
  if (weightLb === 55) return 18;
  if (weightLb > 55 && weightLb < 75) return 22;
  if (weightLb === 75) return 22;
  if (weightLb > 75) return 28;
  return 0;
}

/** Omni get_maxGirth(weight_lb) → in */
export function getMaxGirthIn(weightLb: number): number {
  if (weightLb > 0 && weightLb < 5) return 10;
  if (weightLb === 5) return 15;
  if (weightLb > 5 && weightLb < 10) return 15;
  if (weightLb === 10) return 23;
  if (weightLb > 10 && weightLb < 25) return 23;
  if (weightLb === 25) return 29;
  if (weightLb > 25 && weightLb < 55) return 29;
  if (weightLb === 55) return 39;
  if (weightLb > 55 && weightLb < 75) return 39;
  if (weightLb === 75) return 48;
  if (weightLb > 75) return 48;
  return 0;
}

export function calculateDogHarnessSize(input: {
  weightKg: number;
  girthCm: number;
}): DogHarnessSizeResult {
  if (!(input.weightKg > 0) || !Number.isFinite(input.weightKg)) {
    throw new Error('Weight must be a positive number (kg).');
  }
  if (!(input.girthCm > 0) || !Number.isFinite(input.girthCm)) {
    throw new Error('Girth must be a positive number (cm).');
  }
  const weightLb = input.weightKg * LB_PER_KG;
  const girthIn = input.girthCm / CM_PER_IN;

  const minWeightKg = getMinWeightLb(girthIn) / LB_PER_KG;
  const maxWeightKg = getMaxWeightLb(girthIn) / LB_PER_KG;
  const minGirthCm = getMinGirthIn(weightLb) * CM_PER_IN;
  const maxGirthCm = getMaxGirthIn(weightLb) * CM_PER_IN;

  return {
    minWeightKg: round(minWeightKg, 2),
    maxWeightKg: round(maxWeightKg, 2),
    minGirthCm: round(minGirthCm, 2),
    maxGirthCm: round(maxGirthCm, 2),
    interpretation: `For this girth, chart weight ≈ ${round(minWeightKg, 1)}–${round(maxWeightKg, 1)} kg; for this weight, girth ≈ ${round(minGirthCm, 1)}–${round(maxGirthCm, 1)} cm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
