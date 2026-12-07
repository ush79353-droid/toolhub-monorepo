/**
 * Cat daily energy: RER = 70 × weight_kg^0.75; MER = RER × coefficient.
 * Coefficients: Omni Cat Calorie Calculator.
 * Source: https://www.omnicalculator.com/biology/cat-calorie
 */

import { getCondition } from './conditions';
import type { CatCalorieResult, CatConditionId } from './types';

export const RER_FACTOR = 70;
export const RER_EXPONENT = 0.75;

export const SOURCE_NOTE =
  'Omni: RER = 70 × kg^0.75; MER = RER × condition coefficient.';

export const DISCLAIMER =
  'Educational estimate only — age, health, lactation, and illness change needs. Confirm feeding plans with a veterinarian.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRestingEnergyKcal(weightKg: number): number {
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Weight must be a positive number (kg).');
  }
  return RER_FACTOR * weightKg ** RER_EXPONENT;
}

export function calculateCatCalorie(input: {
  weightKg: number;
  conditionId: CatConditionId;
}): CatCalorieResult {
  const condition = getCondition(input.conditionId);
  const rer = calculateRestingEnergyKcal(input.weightKg);
  const mer = rer * condition.coefficient;

  return {
    restingEnergyKcal: round(rer, 2),
    maintenanceEnergyKcal: round(mer, 2),
    coefficient: condition.coefficient,
    conditionLabel: condition.label,
    interpretation: `RER ${round(rer, 1)} kcal × ${condition.coefficient} (${condition.label}) → MER ${round(mer, 1)} kcal/day.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
