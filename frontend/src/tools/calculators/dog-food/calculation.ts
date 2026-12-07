/**
 * Omni Dog Food Calculator.
 * RER = 70 × kg^0.75; MER = RER × type factor; cups/day = MER / kcal_per_cup
 * https://www.omnicalculator.com/biology/dog-food
 */

import { getDogFoodType } from './types-factors';
import type { DogFoodResult, DogFoodTypeId } from './types';

export const SOURCE_NOTE =
  'Omni: RER=70×kg^0.75; MER=RER×life-stage/activity factor; cups=MER/kcal_per_cup.';

export const DISCLAIMER =
  'Educational estimate only — adjust for body condition and confirm with a veterinarian.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDogFood(input: {
  typeId: DogFoodTypeId;
  weightKg: number;
  caloriesPerCup: number | null;
}): DogFoodResult {
  if (!(input.weightKg > 0) || !Number.isFinite(input.weightKg)) {
    throw new Error('Weight must be a positive number (kg).');
  }
  const type = getDogFoodType(input.typeId);
  const resting = 70 * input.weightKg ** 0.75;
  const total = resting * type.factor;
  let cupsPerDay: number | null = null;
  if (input.caloriesPerCup != null) {
    if (!(input.caloriesPerCup > 0)) {
      throw new Error('Calories per cup must be a positive number.');
    }
    cupsPerDay = total / input.caloriesPerCup;
  }
  return {
    restingCalories: round(resting, 2),
    totalCalories: round(total, 2),
    factor: type.factor,
    typeLabel: type.label,
    cupsPerDay: cupsPerDay == null ? null : round(cupsPerDay, 3),
    interpretation: `RER ${round(resting, 0)} cal × ${type.factor} → ${round(total, 0)} cal/day.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
