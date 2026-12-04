/**
 * Stern et al. 7.5-year diabetes risk logistic model (validated population).
 *
 * x = −13.415 + 0.028(age) + 0.661(female) + 0.412(Latin-American)
 *   + 0.079(fasting glucose mg/dL) + 0.018(SBP) − 0.039(HDL)
 *   + 0.070(BMI) + 0.481(family history)
 * P = 1 / (1 + e^(−x))
 *
 * Source coefficients as specified for this calculator task / Stern model literature.
 * Educational population risk estimate only — not individual clinical prediction.
 */

import type { DiabetesRiskResult } from './types';

export const LB_TO_KG = 0.45359237;
export const IN_TO_M = 0.0254;

export function heightToMeters(value: number, unit: 'cm' | 'in'): number {
  if (unit === 'cm') return value / 100;
  return value * IN_TO_M;
}

export function weightToKg(value: number, unit: 'kg' | 'lb'): number {
  if (unit === 'kg') return value;
  return value * LB_TO_KG;
}

export function calculateBmi(kg: number, meters: number): number {
  return kg / (meters * meters);
}

export function sternLinearPredictor(input: {
  ageYears: number;
  female: boolean;
  latinAmerican: boolean;
  fastingGlucoseMgDl: number;
  sbpMmHg: number;
  hdlMgDl: number;
  bmi: number;
  familyHistory: boolean;
}): number {
  return (
    -13.415 +
    0.028 * input.ageYears +
    0.661 * (input.female ? 1 : 0) +
    0.412 * (input.latinAmerican ? 1 : 0) +
    0.079 * input.fastingGlucoseMgDl +
    0.018 * input.sbpMmHg -
    0.039 * input.hdlMgDl +
    0.07 * input.bmi +
    0.481 * (input.familyHistory ? 1 : 0)
  );
}

export function logisticProbability(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

export function calculateDiabetesRisk(input: {
  ageYears: number;
  female: boolean;
  latinAmerican: boolean;
  fastingGlucoseMgDl: number;
  sbpMmHg: number;
  hdlMgDl: number;
  bmi: number;
  familyHistory: boolean;
}): DiabetesRiskResult {
  const x = sternLinearPredictor(input);
  const probability = logisticProbability(x);
  const percentRisk = 100 * probability;
  return {
    bmi: input.bmi,
    linearPredictor: x,
    probability,
    percentRisk,
    formattedPercent: percentRisk.toFixed(1),
    disclaimer:
      'Stern 7.5-year logistic model for its validated population (Latin American / non-Hispanic white indicators as entered). Educational population estimate only — not an individual clinical prediction or diagnosis.',
  };
}
