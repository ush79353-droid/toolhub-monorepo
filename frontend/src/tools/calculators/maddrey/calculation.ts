/**
 * Modified Maddrey discriminant function (MDF) for severe alcohol-associated hepatitis.
 *
 * MDF = 4.6 × (patient PT − control PT) + total bilirubin (mg/dL)
 *
 * Bilirubin in µmol/L is converted with ÷ 17.1 before the formula.
 * Educational threshold commonly cited: MDF > 32 indicates poor prognosis /
 * severe disease context (not a treatment prescription).
 *
 * Fixture (prompt/screenshot): PT 14, control 12, bili 2 mg/dL → 11.2
 */

import type { BilirubinUnit, MaddreyResult } from './types';

/** Conventional bilirubin conversion: 1 mg/dL ≈ 17.1 µmol/L */
export const BILIRUBIN_UMOL_PER_MG_DL = 17.1;

export const MDF_SEVERE_THRESHOLD = 32;

export function bilirubinToMgDl(value: number, unit: BilirubinUnit): number {
  if (unit === 'umol/L') return value / BILIRUBIN_UMOL_PER_MG_DL;
  return value;
}

export function bilirubinFromMgDl(mgDl: number, unit: BilirubinUnit): number {
  if (unit === 'umol/L') return mgDl * BILIRUBIN_UMOL_PER_MG_DL;
  return mgDl;
}

export function computeMdf(
  patientPtSec: number,
  controlPtSec: number,
  bilirubinMgDl: number,
): number {
  return 4.6 * (patientPtSec - controlPtSec) + bilirubinMgDl;
}

export function formatMdf(mdf: number): string {
  // Match screenshot example precision (11.2); keep one decimal when clean.
  const rounded = Math.round(mdf * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function calculateMaddrey(input: {
  patientPtSec: number;
  controlPtSec: number;
  bilirubin: number;
  bilirubinUnit: BilirubinUnit;
}): MaddreyResult | null {
  const { patientPtSec, controlPtSec, bilirubin, bilirubinUnit } = input;
  if (
    !Number.isFinite(patientPtSec) ||
    !Number.isFinite(controlPtSec) ||
    !Number.isFinite(bilirubin) ||
    !(controlPtSec > 0) ||
    patientPtSec < 0 ||
    bilirubin < 0
  ) {
    return null;
  }
  const biliMg = bilirubinToMgDl(bilirubin, bilirubinUnit);
  if (!Number.isFinite(biliMg)) return null;
  const mdf = computeMdf(patientPtSec, controlPtSec, biliMg);
  if (!Number.isFinite(mdf)) return null;
  const aboveThreshold = mdf > MDF_SEVERE_THRESHOLD;
  return {
    mdf,
    formattedMdf: formatMdf(mdf),
    aboveThreshold,
    interpretation: aboveThreshold
      ? `MDF > ${MDF_SEVERE_THRESHOLD} is commonly discussed as a poor-prognosis / severe alcohol-associated hepatitis threshold in historical literature — educational context only, not a treatment order.`
      : `MDF ≤ ${MDF_SEVERE_THRESHOLD} is below the commonly cited severe-disease threshold of >${MDF_SEVERE_THRESHOLD}. Interpretation requires the clinical alcohol-associated hepatitis context.`,
    disclaimer:
      'Educational modified Maddrey discriminant function only. Not a standalone diagnosis and not steroid/transplant advice. Decisions require a qualified clinician.',
  };
}
