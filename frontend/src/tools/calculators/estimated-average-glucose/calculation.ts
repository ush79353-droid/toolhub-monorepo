/**
 * Estimated Average Glucose (eAG) from HbA1c — ADAG equation.
 *
 * eAG (mg/dL) = 28.7 × HbA1c(%) − 46.7
 * HbA1c(%) = (eAG_mg/dL + 46.7) / 28.7
 *
 * Source: Nathan DM et al. ADAG; ADA professional glucose calculator
 * https://professional.diabetes.org/glucose_calc
 *
 * Diabetes Yes/No is educational context only — it does not change the equation.
 */

import type {
  A1cCategory,
  DiabetesAnswer,
  EstimatedAverageGlucoseResult,
  GlucoseUnit,
} from './types';

export const ADAG_SLOPE = 28.7;
export const ADAG_INTERCEPT = 46.7;
export const MGDL_PER_MMOLL = 18.0182;

export function eagMgDlFromA1c(a1cPercent: number): number {
  return ADAG_SLOPE * a1cPercent - ADAG_INTERCEPT;
}

export function a1cFromEagMgDl(eagMgDl: number): number {
  return (eagMgDl + ADAG_INTERCEPT) / ADAG_SLOPE;
}

export function mgDlToDisplay(mgDl: number, unit: GlucoseUnit): number {
  if (unit === 'mmol/L') return mgDl / MGDL_PER_MMOLL;
  return mgDl;
}

export function displayToMgDl(value: number, unit: GlucoseUnit): number {
  if (unit === 'mmol/L') return value * MGDL_PER_MMOLL;
  return value;
}

export function categorizeA1c(a1cPercent: number): {
  category: A1cCategory;
  label: string;
} {
  if (!Number.isFinite(a1cPercent)) {
    return { category: 'unknown', label: '—' };
  }
  if (a1cPercent < 5.7) return { category: 'normal', label: 'Normal range (ADA)' };
  if (a1cPercent < 6.5) {
    return { category: 'prediabetes', label: 'Prediabetes range (ADA)' };
  }
  return { category: 'diabetes', label: 'Diabetes range (ADA)' };
}

export function roundA1c(value: number): number {
  return Math.round(value * 10) / 10;
}

export function roundGlucose(value: number, unit: GlucoseUnit): number {
  if (unit === 'mmol/L') return Math.round(value * 10) / 10;
  return Math.round(value);
}

export function contextNoteFor(hasDiabetes: DiabetesAnswer): string {
  return hasDiabetes === 'yes'
    ? 'You indicated a diabetes history — discuss targets with your clinician. The ADAG equation itself is unchanged.'
    : 'You indicated no diabetes history — ADA diagnostic bands below are educational context only.';
}

export function calculateEstimatedAverageGlucose(input: {
  a1cPercent: number;
  glucoseUnit: GlucoseUnit;
  hasDiabetes: DiabetesAnswer;
}): EstimatedAverageGlucoseResult {
  const eagMgDl = eagMgDlFromA1c(input.a1cPercent);
  const eagDisplay = mgDlToDisplay(eagMgDl, input.glucoseUnit);
  const { category, label } = categorizeA1c(input.a1cPercent);
  const a1cRounded = roundA1c(input.a1cPercent);
  const eagRounded = roundGlucose(eagDisplay, input.glucoseUnit);

  return {
    a1cPercent: input.a1cPercent,
    eagMgDl,
    eagDisplay,
    glucoseUnit: input.glucoseUnit,
    category,
    categoryLabel: label,
    formattedA1c: a1cRounded.toFixed(1),
    formattedEag:
      input.glucoseUnit === 'mmol/L'
        ? eagRounded.toFixed(1)
        : String(eagRounded),
    hasDiabetes: input.hasDiabetes,
    contextNote: contextNoteFor(input.hasDiabetes),
    disclaimer:
      'eAG estimates average glucose over roughly the prior 2–3 months from HbA1c (ADAG). It is not a fingerstick reading and not a diagnosis.',
  };
}
