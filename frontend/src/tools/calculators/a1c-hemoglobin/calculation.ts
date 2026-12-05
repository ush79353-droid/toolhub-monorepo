/**
 * HbA1c ↔ estimated average glucose (ADAG), pure ADR-018.
 *
 * eAG (mg/dL) = 28.7 × A1c(%) − 46.7
 * A1c(%) = (eAG_mg/dL + 46.7) / 28.7
 *
 * Source: Nathan DM et al. ADAG study; ADA professional glucose calculator
 * https://professional.diabetes.org/glucose_calc
 *
 * Categories (ADA diagnostic cut-points for HbA1c %):
 * - Normal: &lt; 5.7
 * - Prediabetes: 5.7–6.4
 * - Diabetes: ≥ 6.5
 *
 * Educational estimate only — not a diagnosis.
 */

import type {
  A1cCategory,
  A1cHemoglobinResult,
  GlucoseUnit,
} from './types';

/** Exact ADAG linear coefficients (mg/dL). */
export const ADAG_SLOPE = 28.7;
export const ADAG_INTERCEPT = 46.7;

/** Conventional glucose conversion: mmol/L = mg/dL ÷ 18.0182 */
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
  if (a1cPercent < 5.7) return { category: 'normal', label: 'Normal' };
  if (a1cPercent < 6.5) return { category: 'prediabetes', label: 'Pre-diabetes' };
  return { category: 'diabetes', label: 'Diabetes' };
}

export function roundA1c(value: number): number {
  return Math.round(value * 10) / 10;
}

export function roundGlucose(value: number, unit: GlucoseUnit): number {
  if (unit === 'mmol/L') return Math.round(value * 10) / 10;
  return Math.round(value);
}

export function calculateA1cHemoglobin(input: {
  a1cPercent: number;
  glucoseUnit: GlucoseUnit;
}): A1cHemoglobinResult {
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
    disclaimer:
      'eAG is an ADAG-based estimate of average glucose over roughly the prior 2–3 months. It is not a diagnosis of diabetes or prediabetes. Confirm results with a clinician and laboratory testing.',
  };
}
