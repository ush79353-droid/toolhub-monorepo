/**
 * Omni Dog Calorie Calculator.
 * kcal/day = factor × weight_kg^0.75
 * Factors: low 95, moderate-low 110, moderate-high 125, high 175.
 * Food: g/day = (kcal/day × 100) / (kcal per 100 g)
 * https://www.omnicalculator.com/biology/dog-calorie
 */

import { getDogActivity } from './activities';
import type { DogActivityId, DogCalorieResult } from './types';

export const SOURCE_NOTE =
  'Omni: kcal/day = factor × kg^0.75 (95/110/125/175 by activity); food g = kcal×100/energy.';

export const DISCLAIMER =
  'Estimate only — confirm feeding plans with a veterinarian. Transition food gradually.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDogCalorie(input: {
  activityId: DogActivityId;
  weightKg: number;
  energyKcalPer100g: number | null;
  days: number | null;
}): DogCalorieResult {
  if (!(input.weightKg > 0) || !Number.isFinite(input.weightKg)) {
    throw new Error('Weight must be a positive number (kg).');
  }
  const activity = getDogActivity(input.activityId);
  const kcalPerDay = activity.factor * input.weightKg ** 0.75;

  let gramsPerDay: number | null = null;
  let gramsForDays: number | null = null;
  if (input.energyKcalPer100g != null) {
    if (!(input.energyKcalPer100g > 0)) {
      throw new Error('Energy content must be a positive number (kcal/100g).');
    }
    gramsPerDay = (kcalPerDay * 100) / input.energyKcalPer100g;
    if (input.days != null) {
      if (!(input.days > 0)) {
        throw new Error('Days must be a positive number.');
      }
      gramsForDays = gramsPerDay * input.days;
    }
  }

  return {
    kcalPerDay: round(kcalPerDay, 2),
    activityLabel: activity.label,
    factor: activity.factor,
    gramsPerDay: gramsPerDay == null ? null : round(gramsPerDay, 2),
    gramsForDays: gramsForDays == null ? null : round(gramsForDays, 2),
    interpretation: `≈ ${round(kcalPerDay, 0)} kcal/day (${activity.factor} × kg^0.75).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
