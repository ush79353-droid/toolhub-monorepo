/**
 * LDL cholesterol estimates from total cholesterol, HDL, and triglycerides.
 *
 * Friedewald et al. (1972); conventional forms:
 *   mg/dL: LDL = TC − HDL − TG/5
 *   mmol/L: LDL = TC − HDL − TG/2.2
 *
 * Martin/Hopkins (Martin SS et al., JAMA 2013;310(19):2061–2068; Merck Manual):
 *   LDL = Non-HDL − TG/novel factor
 *   Non-HDL = TC − HDL
 *   Novel factor from triglyceride and non-HDL strata (mg/dL, rounded).
 *
 * Internal math uses mg/dL after NCBI Bookshelf NBK83505 factors:
 *   cholesterol (TC/HDL/LDL): mg/dL ↔ mmol/L via 38.67
 *   triglycerides: mg/dL ↔ mmol/L via 88.57
 *
 * Friedewald is unreliable when TG > 400 mg/dL (≈4.52 mmol/L); this tool then
 * reports Martin/Hopkins when strata are available. Educational estimate only.
 */

import type { LipidUnit, LdlEstimateMethod, LdlResult } from './types';

export const CHOL_MG_PER_MMOL = 38.67;
export const TRIG_MG_PER_MMOL = 88.57;

/** Friedewald upper TG limit (mg/dL) per common lab guidance. */
export const FRIEDEWALD_MAX_TG_MGDL = 400;

/** mmol/L TG threshold equivalent to 400 mg/dL (NCBI 88.57). */
export const FRIEDEWALD_MAX_TG_MMOL = FRIEDEWALD_MAX_TG_MGDL / TRIG_MG_PER_MMOL;

export const FRIEDEWALD_DIVISOR_MGDL = 5;
export const FRIEDEWALD_DIVISOR_MMOL = 2.2;

export const DISCLAIMER =
  'Educational LDL estimate from a standard lipid panel. Not a diagnosis or treatment recommendation. Fasting sample and clinical context required.';

/** Merck Manual / JAMA 2013 Martin novel-factor table (30 TG × 6 non-HDL strata). */
const MARTIN_TG_MIN: readonly number[] = [
  7, 50, 57, 62, 67, 72, 76, 80, 84, 88, 93, 97, 101, 106, 111, 116, 121, 127,
  133, 139, 147, 155, 164, 174, 186, 202, 221, 248, 293, 400,
];

const MARTIN_NOVEL_FACTORS: readonly (readonly number[])[] = [
  [3.5, 3.4, 3.3, 3.3, 3.2, 3.1],
  [4.0, 3.9, 3.7, 3.6, 3.6, 3.4],
  [4.3, 4.1, 4.0, 3.9, 3.8, 3.6],
  [4.5, 4.3, 4.1, 4.0, 3.9, 3.9],
  [4.7, 4.4, 4.3, 4.2, 4.1, 3.9],
  [4.8, 4.6, 4.4, 4.2, 4.2, 4.1],
  [4.9, 4.6, 4.5, 4.3, 4.3, 4.2],
  [5.0, 4.8, 4.6, 4.4, 4.3, 4.2],
  [5.1, 4.8, 4.6, 4.5, 4.4, 4.3],
  [5.2, 4.9, 4.7, 4.6, 4.4, 4.3],
  [5.3, 5.0, 4.8, 4.7, 4.5, 4.4],
  [5.4, 5.1, 4.8, 4.7, 4.5, 4.3],
  [5.5, 5.2, 5.0, 4.7, 4.6, 4.5],
  [5.6, 5.3, 5.0, 4.8, 4.6, 4.5],
  [5.7, 5.4, 5.1, 4.9, 4.7, 4.5],
  [5.8, 5.5, 5.2, 5.0, 4.8, 4.6],
  [6.0, 5.5, 5.3, 5.0, 4.8, 4.6],
  [6.1, 5.7, 5.3, 5.1, 4.9, 4.7],
  [6.2, 5.8, 5.4, 5.2, 5.0, 4.7],
  [6.3, 5.9, 5.6, 5.3, 5.0, 4.8],
  [6.5, 6.0, 5.7, 5.4, 5.1, 4.8],
  [6.7, 6.2, 5.8, 5.4, 5.2, 4.9],
  [6.8, 6.3, 5.9, 5.5, 5.3, 5.0],
  [7.0, 6.5, 6.0, 5.7, 5.4, 5.1],
  [7.3, 6.7, 6.2, 5.8, 5.5, 5.2],
  [7.6, 6.9, 6.4, 6.0, 5.6, 5.3],
  [8.0, 7.2, 6.6, 6.2, 5.9, 5.4],
  [8.5, 7.6, 7.0, 6.5, 6.1, 5.6],
  [9.5, 8.3, 7.5, 7.0, 6.5, 5.9],
  [11.9, 10.0, 8.8, 8.1, 7.5, 6.7],
];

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

export function formatLdl(mgDl: number, unit: LipidUnit): string {
  const display = cholFromMgDl(mgDl, unit);
  const digits = unit === 'mg/dL' ? 1 : 2;
  return display.toFixed(digits);
}

function nonHdlColumn(nonHdlRounded: number): number {
  if (nonHdlRounded < 100) return 0;
  if (nonHdlRounded < 130) return 1;
  if (nonHdlRounded < 160) return 2;
  if (nonHdlRounded < 190) return 3;
  if (nonHdlRounded < 220) return 4;
  return 5;
}

function tgRowIndex(tgRounded: number): number | null {
  if (tgRounded < MARTIN_TG_MIN[0]!) return null;
  let row = 0;
  for (let i = 1; i < MARTIN_TG_MIN.length; i += 1) {
    if (tgRounded >= MARTIN_TG_MIN[i]!) row = i;
    else break;
  }
  return row;
}

/** Martin/Hopkins novel factor from rounded mg/dL TG and non-HDL (Merck Manual table). */
export function martinHopkinsNovelFactor(
  tgMgDl: number,
  nonHdlMgDl: number,
): number | null {
  const tg = Math.round(tgMgDl);
  const nonHdl = Math.round(nonHdlMgDl);
  const row = tgRowIndex(tg);
  if (row === null) return null;
  const col = nonHdlColumn(nonHdl);
  return MARTIN_NOVEL_FACTORS[row]![col]!;
}

export function friedewaldLdlMgDl(
  tcMgDl: number,
  hdlMgDl: number,
  tgMgDl: number,
): number {
  return tcMgDl - hdlMgDl - tgMgDl / FRIEDEWALD_DIVISOR_MGDL;
}

export function martinHopkinsLdlMgDl(
  tcMgDl: number,
  hdlMgDl: number,
  tgMgDl: number,
): { ldl: number; novelFactor: number } | null {
  const nonHdl = tcMgDl - hdlMgDl;
  const factor = martinHopkinsNovelFactor(tgMgDl, nonHdl);
  if (factor === null || !(factor > 0)) return null;
  return { ldl: nonHdl - tgMgDl / factor, novelFactor: factor };
}

export function friedewaldLdlFromUnit(
  tc: number,
  hdl: number,
  tg: number,
  unit: LipidUnit,
): number {
  if (unit === 'mmol/L') {
    return tc - hdl - tg / FRIEDEWALD_DIVISOR_MMOL;
  }
  return friedewaldLdlMgDl(tc, hdl, tg);
}

export function interpretLdlTeaching(mgDl: number): string {
  if (mgDl < 70) return 'Below typical high-risk ESC-style target (< 70 mg/dL reference).';
  if (mgDl < 100) return 'Below moderate-risk reference (< 100 mg/dL).';
  if (mgDl < 115) return 'Below low-risk reference (< 115 mg/dL).';
  if (mgDl < 130) return 'Near/at general desirable band for many adults (< 130 mg/dL).';
  return 'Above common desirable range — clinical context required.';
}

export function calculateLdl(input: {
  totalCholesterol: number;
  hdl: number;
  triglycerides: number;
  unit: LipidUnit;
}): LdlResult | null {
  const { totalCholesterol, hdl, triglycerides, unit } = input;
  if (!(totalCholesterol >= 0) || !(hdl >= 0) || !(triglycerides >= 0)) {
    return null;
  }
  if (!(hdl > 0) || !(triglycerides > 0) || !(totalCholesterol > hdl)) {
    return null;
  }

  const tcMg = cholToMgDl(totalCholesterol, unit);
  const hdlMg = cholToMgDl(hdl, unit);
  const tgMg = trigToMgDl(triglycerides, unit);

  const warnings: string[] = [];
  if (tgMg > 150) {
    warnings.push(
      'Triglycerides above 150 mg/dL reduce Friedewald accuracy; Martin/Hopkins may track direct LDL better in that range.',
    );
  }
  if (hdlMg >= tcMg) {
    return null;
  }

  let method: LdlEstimateMethod;
  let ldlMg: number;
  let novelFactor: number | null = null;
  let formulaCitation: string;

  if (tgMg <= FRIEDEWALD_MAX_TG_MGDL) {
    method = 'friedewald';
    ldlMg = friedewaldLdlMgDl(tcMg, hdlMg, tgMg);
    formulaCitation =
      'Friedewald: LDL = TC − HDL − TG/5 (mg/dL) or TC − HDL − TG/2.2 (mmol/L).';
  } else {
    const mh = martinHopkinsLdlMgDl(tcMg, hdlMg, tgMg);
    if (!mh) return null;
    method = 'martin-hopkins';
    ldlMg = mh.ldl;
    novelFactor = mh.novelFactor;
    formulaCitation =
      'Martin/Hopkins (JAMA 2013): LDL = Non-HDL − TG/novel factor; Merck Manual strata for TG > 400 mg/dL.';
    warnings.unshift(
      'Friedewald is not used when triglycerides exceed 400 mg/dL (≈4.5 mmol/L).',
    );
  }

  if (ldlMg < 0) {
    warnings.push(
      'Calculated LDL is negative — check values or use direct LDL measurement.',
    );
  }

  const methodLabel =
    method === 'friedewald'
      ? 'Friedewald estimate'
      : 'Martin/Hopkins estimate';

  return {
    ldlMgDl: ldlMg,
    formattedLdl: formatLdl(ldlMg, unit),
    unit,
    method,
    methodLabel,
    formulaCitation,
    novelFactor,
    warnings,
    teachingNote: interpretLdlTeaching(ldlMg),
    disclaimer: DISCLAIMER,
  };
}