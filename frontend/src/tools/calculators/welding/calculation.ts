/**
 * Weld joint strength (Omni construction/welding).
 * Fillet throat factor 0.707; P in N with s,l in mm and σ in MPa (N/mm²).
 * Transverse single: P = 0.707·s·σt·l
 * Transverse/longitudinal double: ×2 (longitudinal uses τ)
 * Butt single: P = t·l·σt; double: P = (t1+t2)·l·σt
 * Source: https://www.omnicalculator.com/construction/welding
 */

import type { WeldType } from './types';

export const THROAT_FACTOR = 0.707;

export const SOURCE_NOTE =
  'Omni welding: fillet P=k·0.707·s·σ·l (k=1 or 2); butt P=t·l·σ.';

export const DISCLAIMER =
  'Educational weld-capacity estimate. Confirm with applicable welding codes.';

export interface WeldingResult {
  weldType: WeldType;
  lengthMm: number;
  sizeMm: number;
  size2Mm: number | null;
  tensileMpa: number;
  shearMpa: number | null;
  strengthN: number;
  strengthKN: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function strengthFromGeometry(input: {
  weldType: WeldType;
  lengthMm: number;
  sizeMm: number;
  size2Mm?: number | null;
  tensileMpa: number;
  shearMpa?: number | null;
}): number {
  const { weldType, lengthMm, sizeMm, tensileMpa } = input;
  if (!(lengthMm > 0) || !(sizeMm > 0) || !(tensileMpa > 0)) {
    throw new Error('Length, size, and strength must be positive.');
  }
  switch (weldType) {
    case 'transverse_single':
      return THROAT_FACTOR * sizeMm * tensileMpa * lengthMm;
    case 'transverse_double':
      return 2 * THROAT_FACTOR * sizeMm * tensileMpa * lengthMm;
    case 'longitudinal_double': {
      const tau = input.shearMpa ?? tensileMpa;
      if (!(tau > 0)) throw new Error('Shear strength must be positive.');
      return 2 * THROAT_FACTOR * sizeMm * tau * lengthMm;
    }
    case 'butt_single':
      return sizeMm * lengthMm * tensileMpa;
    case 'butt_double': {
      const t2 = input.size2Mm ?? sizeMm;
      if (!(t2 > 0)) throw new Error('Second throat must be positive.');
      return (sizeMm + t2) * lengthMm * tensileMpa;
    }
  }
}

/** Solve length from P (other geometry known). */
export function lengthFromStrength(input: {
  weldType: WeldType;
  sizeMm: number;
  size2Mm?: number | null;
  tensileMpa: number;
  shearMpa?: number | null;
  strengthN: number;
}): number {
  const P = input.strengthN;
  if (!(P > 0)) throw new Error('Strength must be positive.');
  const { weldType, sizeMm, tensileMpa } = input;
  switch (weldType) {
    case 'transverse_single':
      return P / (THROAT_FACTOR * sizeMm * tensileMpa);
    case 'transverse_double':
      return P / (2 * THROAT_FACTOR * sizeMm * tensileMpa);
    case 'longitudinal_double': {
      const tau = input.shearMpa ?? tensileMpa;
      return P / (2 * THROAT_FACTOR * sizeMm * tau);
    }
    case 'butt_single':
      return P / (sizeMm * tensileMpa);
    case 'butt_double': {
      const t2 = input.size2Mm ?? sizeMm;
      return P / ((sizeMm + t2) * tensileMpa);
    }
  }
}

export function packResult(
  partial: Omit<WeldingResult, 'strengthKN' | 'interpretation' | 'sourceNote' | 'disclaimer'>,
): WeldingResult {
  return {
    ...partial,
    strengthKN: round(partial.strengthN / 1000, 6),
    interpretation: `${round(partial.strengthN / 1000, 3)} kN weld capacity.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function roundWelding(n: number, d = 6): number {
  return round(n, d);
}
