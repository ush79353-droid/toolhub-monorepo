/**
 * Cholesterol ratios (educational lipid panel ratios).
 *
 * TC/HDL = TC / HDL
 * LDL/HDL = LDL / HDL
 * TG/HDL = TG / HDL in the selected concentration convention
 *
 * NCBI Bookshelf NBK83505 conversion factors:
 *   cholesterol (TC/HDL/LDL): mg/dL ↔ mmol/L via 38.67
 *   triglycerides: mg/dL ↔ mmol/L via 88.57
 *
 * TG/HDL numerical value and teaching bands differ for mg/dL vs mmol/L
 * (Omni cholesterol-ratio reference). TC/HDL and LDL/HDL are dimensionless
 * within a consistent unit system.
 *
 * Not a diagnosis or treatment recommendation.
 */

import type { CholesterolRatioResult, LipidUnit } from './types';

export const CHOL_MG_PER_MMOL = 38.67;
export const TRIG_MG_PER_MMOL = 88.57;

export const DISCLAIMER =
  'Educational cholesterol ratios only. Ratios do not replace absolute lipid targets or clinical CVD risk assessment. Not a diagnosis.';

export function cholToMgDl(value: number, unit: LipidUnit): number {
  return unit === 'mmol/L' ? value * CHOL_MG_PER_MMOL : value;
}

export function cholFromMgDl(mgDl: number, unit: LipidUnit): number {
  return unit === 'mmol/L' ? mgDl / CHOL_MG_PER_MMOL : mgDl;
}

export function trigToMgDl(value: number, unit: LipidUnit): number {
  return unit === 'mmol/L' ? value * TRIG_MG_PER_MMOL : value;
}

export function trigFromMgDl(mgDl: number, unit: LipidUnit): number {
  return unit === 'mmol/L' ? mgDl / TRIG_MG_PER_MMOL : mgDl;
}

export function formatRatio(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return rounded.toFixed(2);
}

export function interpretTcHdl(ratio: number): string {
  if (ratio < 3.5) return 'Ideal (under 3.5)';
  if (ratio < 5) return 'Good (under 5.0)';
  return 'High (over 5.0)';
}

export function interpretLdlHdl(ratio: number): string {
  if (ratio < 2) return 'Ideal (below 2.0)';
  if (ratio <= 5) return 'Good (below/at 5.0)';
  return 'Too high (above 5.0)';
}

/** mg/dL convention bands from Omni teaching copy. */
export function interpretTgHdlMgDl(ratio: number): string {
  if (ratio <= 2) return 'Ideal (≤ 2.0)';
  if (ratio < 4) return 'Elevated (between ideal and high)';
  if (ratio <= 6) return 'High (4.0–6.0)';
  return 'Too high (≥ 6.0)';
}

/** mmol/L convention bands from Omni teaching copy. */
export function interpretTgHdlMmol(ratio: number): string {
  if (ratio <= 0.87) return 'Ideal (≤ 0.87)';
  if (ratio < 1.74) return 'Elevated (between ideal and high)';
  if (ratio <= 2.62) return 'High (1.74–2.62)';
  return 'Too high (≥ 2.62)';
}

export function calculateCholesterolRatio(input: {
  totalCholesterol: number;
  hdl: number;
  ldl: number;
  triglycerides: number;
  unit: LipidUnit;
  showTgHdlInMmol: boolean;
}): CholesterolRatioResult | null {
  const { totalCholesterol, hdl, ldl, triglycerides, unit, showTgHdlInMmol } =
    input;
  if (
    !(hdl > 0) ||
    !(totalCholesterol > 0) ||
    !(ldl > 0) ||
    !(triglycerides > 0)
  ) {
    return null;
  }

  // Normalize to mg/dL internally for consistent TG→mmol path.
  const tcMg = cholToMgDl(totalCholesterol, unit);
  const hdlMg = cholToMgDl(hdl, unit);
  const ldlMg = cholToMgDl(ldl, unit);
  const tgMg = trigToMgDl(triglycerides, unit);

  const tcHdl = tcMg / hdlMg;
  const ldlHdl = ldlMg / hdlMg;

  let tgHdl: number;
  let tgHdlConvention: 'mg/dL' | 'mmol/L';
  let tgHdlBand: string;

  if (showTgHdlInMmol || unit === 'mmol/L') {
    // When checkbox is on, force TG and HDL into mmol/L before the ratio
    // (prompt). When the shared unit is already mmol/L, the same molar ratio
    // applies (TG mmol / HDL mmol).
    const tgMmol = tgMg / TRIG_MG_PER_MMOL;
    const hdlMmol = hdlMg / CHOL_MG_PER_MMOL;
    tgHdl = tgMmol / hdlMmol;
    tgHdlConvention = 'mmol/L';
    tgHdlBand = interpretTgHdlMmol(tgHdl);
  } else {
    tgHdl = tgMg / hdlMg;
    tgHdlConvention = 'mg/dL';
    tgHdlBand = interpretTgHdlMgDl(tgHdl);
  }

  return {
    tcHdl,
    tgHdl,
    ldlHdl,
    formattedTcHdl: formatRatio(tcHdl),
    formattedTgHdl: formatRatio(tgHdl),
    formattedLdlHdl: formatRatio(ldlHdl),
    tcHdlBand: interpretTcHdl(tcHdl),
    tgHdlBand,
    ldlHdlBand: interpretLdlHdl(ldlHdl),
    tgHdlConvention,
    disclaimer: DISCLAIMER,
  };
}
