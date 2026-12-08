/**
 * Omni Pine Straw Calculator.
 * area = length × width (ft²)
 * bales = ceil(area / coverageSqFtPerBale)  — default coverage 40 ft²/bale
 * https://www.omnicalculator.com/biology/pine-straw
 */

import type { PineStrawResult } from './types';

export const DEFAULT_COVERAGE_SQFT = 40;

export const SOURCE_NOTE =
  'Omni: bales = area_ft² ÷ coverage_ft²_per_bale (default 40; ~35–40 ft² at 2–3 in depth).';

export const DISCLAIMER =
  'Educational estimate only — coverage varies with depth, slope, and bale size.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePineStraw(input: {
  lengthFt: number;
  widthFt: number;
  coverageSqFtPerBale: number;
}): PineStrawResult {
  const { lengthFt, widthFt, coverageSqFtPerBale } = input;
  if (!(lengthFt > 0) || !(widthFt > 0)) {
    throw new Error('Length and width must be positive feet.');
  }
  if (!(coverageSqFtPerBale > 0)) {
    throw new Error('Coverage (ft² per bale) must be positive.');
  }

  const areaSqFt = lengthFt * widthFt;
  const balesNeeded = Math.ceil(areaSqFt / coverageSqFtPerBale);

  return {
    areaSqFt: round(areaSqFt, 4),
    balesNeeded,
    interpretation: `${round(areaSqFt, 2)} ft² → ${balesNeeded} bale(s) at ${coverageSqFtPerBale} ft²/bale.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
