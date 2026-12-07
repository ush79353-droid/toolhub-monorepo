/**
 * Omni Dog Water Intake.
 * daily_mL = weight_kg × activity_factor
 * Low 40 / Medium 50 / High 60 mL per kg.
 * https://www.omnicalculator.com/biology/dog-water-intake
 */

import type { DogWaterActivity, DogWaterIntakeResult } from './types';

export const ACTIVITY_FACTORS: Record<DogWaterActivity, number> = {
  low: 40,
  medium: 50,
  high: 60,
};

export const SOURCE_NOTE =
  'Omni: daily water mL = weight_kg × activity factor (Low 40 / Medium 50 / High 60).';

export const DISCLAIMER =
  'Informational estimate only — double-check with a veterinarian. Illness, diet moisture, and weather change needs.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDogWaterIntake(input: {
  weightKg: number;
  activity: DogWaterActivity;
}): DogWaterIntakeResult {
  const { weightKg, activity } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Weight must be a positive number of kilograms.');
  }
  const factor = ACTIVITY_FACTORS[activity];
  if (!factor) throw new Error('Select an activity level.');
  const dailyWaterMl = weightKg * factor;
  return {
    weightKg: round(weightKg, 6),
    activity,
    activityFactorMlPerKg: factor,
    dailyWaterMl: round(dailyWaterMl, 4),
    interpretation: `≈ ${round(dailyWaterMl, 0)} mL/day (${factor} mL/kg × ${round(weightKg, 2)} kg, ${activity} activity).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
