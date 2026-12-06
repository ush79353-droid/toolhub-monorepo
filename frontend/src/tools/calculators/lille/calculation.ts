/**
 * Lille model (Louvet et al., Hepatology 2007) for severe alcohol-associated
 * hepatitis on corticosteroids (day-0 / day-7 bilirubin).
 *
 * R = 3.19 − 0.101×age + 0.147×albumin_g/L
 *     + 0.0165×(bilirubin_day0 − bilirubin_day7)_µmol/L
 *     − 0.206×renal_insufficiency
 *     − 0.0065×bilirubin_day0_µmol/L
 *     − 0.0096×PT_seconds
 *
 * Lille score = exp(−R) / (1 + exp(−R))  ∈ (0, 1)
 *
 * Renal insufficiency = 1 if creatinine > 1.3 mg/dL (≈115 µmol/L), else 0.
 *
 * Note: task prompt wrote (bili7 − bili0); Louvet primary uses (bili0 − bili7).
 * We implement the primary Louvet delta. OCR of some secondary pages also
 * mis-states the renal coefficient (0.206, not 2.066).
 *
 * Common educational cutoff: score ≥ 0.45 associated with poorer response /
 * survival in the derivation context — not a treatment order.
 */

import type {
  AlbuminUnit,
  BilirubinUnit,
  CreatinineUnit,
  LilleResult,
} from './types';

export const CREATININE_UMOL_PER_MG_DL = 88.4;
export const BILIRUBIN_UMOL_PER_MG_DL = 17.1;
export const RENAL_THRESHOLD_MG_DL = 1.3;
export const LILLE_POOR_RESPONSE_CUTOFF = 0.45;

export function creatinineToMgDl(
  value: number,
  unit: CreatinineUnit,
): number {
  return unit === 'umol/L' ? value / CREATININE_UMOL_PER_MG_DL : value;
}

export function creatinineFromMgDl(
  mgDl: number,
  unit: CreatinineUnit,
): number {
  return unit === 'umol/L' ? mgDl * CREATININE_UMOL_PER_MG_DL : mgDl;
}

export function albuminToGL(value: number, unit: AlbuminUnit): number {
  return unit === 'g/dL' ? value * 10 : value;
}

export function albuminFromGL(gL: number, unit: AlbuminUnit): number {
  return unit === 'g/dL' ? gL / 10 : gL;
}

export function bilirubinToUmol(
  value: number,
  unit: BilirubinUnit,
): number {
  return unit === 'mg/dL' ? value * BILIRUBIN_UMOL_PER_MG_DL : value;
}

export function bilirubinFromUmol(
  umol: number,
  unit: BilirubinUnit,
): number {
  return unit === 'mg/dL' ? umol / BILIRUBIN_UMOL_PER_MG_DL : umol;
}

export function renalInsufficiencyFlag(creatinineMgDl: number): 0 | 1 {
  return creatinineMgDl > RENAL_THRESHOLD_MG_DL ? 1 : 0;
}

export function computeLinearPredictorR(input: {
  ageYears: number;
  albuminGL: number;
  bilirubinDay0Umol: number;
  bilirubinDay7Umol: number;
  renal: 0 | 1;
  ptSec: number;
}): number {
  const {
    ageYears,
    albuminGL,
    bilirubinDay0Umol,
    bilirubinDay7Umol,
    renal,
    ptSec,
  } = input;
  return (
    3.19 -
    0.101 * ageYears +
    0.147 * albuminGL +
    0.0165 * (bilirubinDay0Umol - bilirubinDay7Umol) -
    0.206 * renal -
    0.0065 * bilirubinDay0Umol -
    0.0096 * ptSec
  );
}

/** Numerically stable logistic: exp(-R)/(1+exp(-R)) = 1/(1+exp(R)). */
export function lilleFromR(r: number): number {
  if (!Number.isFinite(r)) return NaN;
  if (r >= 0) {
    const e = Math.exp(-r);
    return e / (1 + e);
  }
  const e = Math.exp(r);
  return 1 / (1 + e);
}

export function formatLilleScore(score: number): string {
  return score.toFixed(3);
}

export function calculateLille(input: {
  ageYears: number;
  ptSec: number;
  creatinine: number;
  creatinineUnit: CreatinineUnit;
  albumin: number;
  albuminUnit: AlbuminUnit;
  bilirubinDay0: number;
  bilirubinDay7: number;
  bilirubinUnit: BilirubinUnit;
}): LilleResult | null {
  const ageYears = input.ageYears;
  const ptSec = input.ptSec;
  if (
    !(ageYears > 0) ||
    !(ptSec > 0) ||
    !(input.creatinine > 0) ||
    !(input.albumin > 0) ||
    !(input.bilirubinDay0 >= 0) ||
    !(input.bilirubinDay7 >= 0)
  ) {
    return null;
  }
  const crMg = creatinineToMgDl(input.creatinine, input.creatinineUnit);
  const albGL = albuminToGL(input.albumin, input.albuminUnit);
  const bili0 = bilirubinToUmol(input.bilirubinDay0, input.bilirubinUnit);
  const bili7 = bilirubinToUmol(input.bilirubinDay7, input.bilirubinUnit);
  const renal = renalInsufficiencyFlag(crMg);
  const r = computeLinearPredictorR({
    ageYears,
    albuminGL: albGL,
    bilirubinDay0Umol: bili0,
    bilirubinDay7Umol: bili7,
    renal,
    ptSec,
  });
  const score = lilleFromR(r);
  if (!Number.isFinite(score)) return null;
  const poor = score >= LILLE_POOR_RESPONSE_CUTOFF;
  return {
    score,
    formattedScore: formatLilleScore(score),
    linearPredictorR: r,
    renalInsufficiency: renal,
    interpretation: poor
      ? `Score ≥ ${LILLE_POOR_RESPONSE_CUTOFF} is commonly discussed as predicting poorer corticosteroid response / survival in the Louvet severe alcohol-associated hepatitis cohort — educational context only.`
      : `Score < ${LILLE_POOR_RESPONSE_CUTOFF} is below the commonly cited poor-response cutoff in the Louvet cohort — educational context only.`,
    disclaimer:
      'Educational Lille model (Louvet 2007) for severe alcohol-associated hepatitis on corticosteroids. Not a treatment order and not for general liver disease.',
  };
}
