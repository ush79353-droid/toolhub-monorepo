/**
 * STOP-Bang questionnaire scoring (Toronto Western / Chung).
 *
 * Each Yes = 1 point (0–8).
 * B: BMI > 35 kg/m² (strict greater-than per instrument wording).
 * A: Age older than 50.
 * N: Neck collar 16 in / 40 cm or larger (≥ 40 cm).
 * G: Male sex.
 *
 * General-population risk (stopbang.ca):
 * 0–2 low, 3–4 intermediate, 5–8 high
 * Also high if ≥2 STOP items AND (male OR BMI>35 OR large neck).
 *
 * Sources: https://www.stopbang.ca/patient/screening.html
 * Chung F et al. Br J Anaesth 2012;108:768-75.
 */

import type { HeightUnit, StopBangRisk, WeightUnit } from './types';

export function heightToMeters(value: number, unit: HeightUnit): number {
  return unit === 'cm' ? value / 100 : value * 0.0254;
}

export function weightToKg(value: number, unit: WeightUnit): number {
  return unit === 'kg' ? value : value * 0.45359237;
}

export function calculateBmi(heightM: number, weightKg: number): number {
  return weightKg / (heightM * heightM);
}

export function classifyStopBangRisk(
  score: number,
  stopCount: number,
  isMale: boolean,
  bmiOver35: boolean,
  neckLarge: boolean,
): { risk: StopBangRisk; riskLabel: string; alternativeHighRisk: boolean } {
  const alternativeHighRisk =
    stopCount >= 2 && (isMale || bmiOver35 || neckLarge);

  let risk: StopBangRisk;
  if (score >= 5 || alternativeHighRisk) {
    risk = 'high';
  } else if (score >= 3) {
    risk = 'intermediate';
  } else {
    risk = 'low';
  }

  const riskLabel =
    risk === 'low'
      ? 'OSA — low risk (screening)'
      : risk === 'intermediate'
        ? 'OSA — intermediate risk (screening)'
        : 'OSA — high risk (screening)';

  return { risk, riskLabel, alternativeHighRisk };
}

export function calculateStopBang(input: {
  isMale: boolean;
  bmi: number | null;
  ageOver50: boolean;
  neckLarge: boolean;
  highBloodPressure: boolean;
  observedApnea: boolean;
  loudSnoring: boolean;
  daytimeTired: boolean;
}): {
  score: number;
  bmi: number | null;
  bmiOver35: boolean;
  isMale: boolean;
  risk: StopBangRisk;
  riskLabel: string;
  alternativeHighRisk: boolean;
  itemPoints: {
    snoring: number;
    tired: number;
    observed: number;
    pressure: number;
    bmi: number;
    age: number;
    neck: number;
    gender: number;
  };
} {
  const bmiOver35 = input.bmi != null && input.bmi > 35;
  const itemPoints = {
    snoring: input.loudSnoring ? 1 : 0,
    tired: input.daytimeTired ? 1 : 0,
    observed: input.observedApnea ? 1 : 0,
    pressure: input.highBloodPressure ? 1 : 0,
    bmi: bmiOver35 ? 1 : 0,
    age: input.ageOver50 ? 1 : 0,
    neck: input.neckLarge ? 1 : 0,
    gender: input.isMale ? 1 : 0,
  };
  const stopCount =
    itemPoints.snoring +
    itemPoints.tired +
    itemPoints.observed +
    itemPoints.pressure;
  const score =
    stopCount +
    itemPoints.bmi +
    itemPoints.age +
    itemPoints.neck +
    itemPoints.gender;

  const { risk, riskLabel, alternativeHighRisk } = classifyStopBangRisk(
    score,
    stopCount,
    input.isMale,
    bmiOver35,
    input.neckLarge,
  );

  return {
    score,
    bmi: input.bmi,
    bmiOver35,
    isMale: input.isMale,
    risk,
    riskLabel,
    alternativeHighRisk,
    itemPoints,
  };
}
