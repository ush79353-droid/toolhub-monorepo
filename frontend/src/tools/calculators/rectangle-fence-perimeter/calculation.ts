/**
 * Rectangle fence perimeter (Omni fence-perimeter).
 *
 * A = L × W
 * areaHa = A / 10_000
 * P = 2(L + W) − o   (o = gate width when enabled, else 0)
 */

import type { RectangleFencePerimeterResult } from './types';

export const SOURCE_NOTE =
  'Omni rectangle fence perimeter: A=L×W; ha=A/10000; P=2(L+W)−gate.';

export const DISCLAIMER =
  'Educational fence length estimate. Verify site measurements and openings.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRectangleFencePerimeter(input: {
  lengthM: number;
  widthM: number;
  gateWidthM: number;
}): RectangleFencePerimeterResult {
  if (!(input.lengthM > 0) || !(input.widthM > 0)) {
    throw new Error('Length and width must be positive');
  }
  if (!(input.gateWidthM >= 0)) {
    throw new Error('Gate width must be non-negative');
  }
  const full = 2 * (input.lengthM + input.widthM);
  if (input.gateWidthM > full) {
    throw new Error('Gate width cannot exceed the fence perimeter');
  }

  const areaM2 = input.lengthM * input.widthM;
  const areaHa = areaM2 / 10_000;
  const perimeterM = full - input.gateWidthM;

  return {
    areaM2: round(areaM2, 4),
    areaHa: round(areaHa, 6),
    perimeterM: round(perimeterM, 4),
    gateWidthM: round(input.gateWidthM, 4),
    interpretation: `Area ${round(areaHa, 4)} ha · fence perimeter ${round(perimeterM, 2)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
