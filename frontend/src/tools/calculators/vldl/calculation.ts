/**
 * VLDL-C estimates from triglycerides.
 *
 * Friedewald (1972) VLDL-C ≈ TG / 5 (mg/dL). In mmol/L panels the analogous
 * divisor is 2.2. Caution when TG > 400 mg/dL (≈4.52 mmol/L).
 *
 * Wilson et al. (Clin Chim Acta 1985) hyperlipidemia correction:
 *   VLDL-C ≈ 0.166 × TG (mg/dL)
 * Caution still advised when TG > 1000 mg/dL (≈11.29 mmol/L).
 *
 * Unit factors (NCBI Bookshelf NBK83505, same as LDL module):
 *   cholesterol mg/dL ↔ mmol/L: 38.67
 *   triglycerides mg/dL ↔ mmol/L: 88.57
 *
 * Normal VLDL teaching range: 2–30 mg/dL (0.1–1.7 mmol/L).
 *
 * Educational estimate only — not a direct assay or treatment decision.
 */

import type { LipidUnit, VldlInput, VldlResult } from './types';

export const CHOL_MG_PER_MMOL = 38.67;
export const TRIG_MG_PER_MMOL = 88.57;
export const FRIEDEWALD_CAUTION_TG_MGDL = 400;
export const WILSON_CAUTION_TG_MGDL = 1000;
export const WILSON_FACTOR = 0.166;
export const NORMAL_VLDL_MGDL = { min: 2, max: 30 } as const;

export const DISCLAIMER =
  'Educational VLDL-C estimates from triglycerides only. Friedewald and Wilson formulas are indirect. Confirm abnormal lipids with a clinician. Values are not stored.';

export function trigToMgDl(value: number, unit: LipidUnit): number {
  return unit === 'mmol/L' ? value * TRIG_MG_PER_MMOL : value;
}

export function trigFromMgDl(mgDl: number, unit: LipidUnit): number {
  return unit === 'mmol/L' ? mgDl / TRIG_MG_PER_MMOL : mgDl;
}

export function cholToDisplay(mgDl: number, unit: LipidUnit): number {
  return unit === 'mmol/L' ? mgDl / CHOL_MG_PER_MMOL : mgDl;
}

export function friedewaldVldlMgDl(tgMgDl: number): number {
  return tgMgDl / 5;
}

export function wilsonVldlMgDl(tgMgDl: number): number {
  return tgMgDl * WILSON_FACTOR;
}

export function calculateVldl(input: VldlInput): VldlResult | null {
  const tg = Number(input.triglycerides.trim().replace(/,/g, ''));
  if (!Number.isFinite(tg) || tg <= 0) return null;

  const tgMgDl = trigToMgDl(tg, input.unit);
  const friedewaldMgDl = friedewaldVldlMgDl(tgMgDl);
  const wilsonMgDl = wilsonVldlMgDl(tgMgDl);

  return {
    unit: input.unit,
    tgMgDl,
    friedewaldMgDl,
    wilsonMgDl,
    friedewaldDisplay: cholToDisplay(friedewaldMgDl, input.unit),
    wilsonDisplay: cholToDisplay(wilsonMgDl, input.unit),
    friedewaldCaution: tgMgDl > FRIEDEWALD_CAUTION_TG_MGDL,
    wilsonCaution: tgMgDl > WILSON_CAUTION_TG_MGDL,
    inNormalRangeFriedewald:
      friedewaldMgDl >= NORMAL_VLDL_MGDL.min &&
      friedewaldMgDl <= NORMAL_VLDL_MGDL.max,
    disclaimer: DISCLAIMER,
  };
}
