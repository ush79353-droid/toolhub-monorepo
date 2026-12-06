/**
 * Room paint volume estimator.
 *
 * Gross wall area = 2 × (L + W) × H (walls only; no ceiling)
 * Net area = gross − door area − window area (≥ 0)
 * Paint volume (L) = netArea × coats / efficiency(m²/L)
 * Cost = volume × price/L
 *
 * Omni-style defaults: door 200×90 cm ×1 = 1.8 m²; window 90×60 ×1 = 0.54 m²;
 * efficiency 16 m²/L; coats 1.
 */

import type { PaintResult } from './types';

export const SOURCE_NOTE =
  'Wall area 2(L+W)H minus doors/windows; liters = area×coats/coverage.';

export const DISCLAIMER =
  'Educational paint estimate. Real coverage depends on surface, texture, and product label.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePaint(input: {
  lengthM: number;
  widthM: number;
  ceilingHeightM: number;
  doorHeightCm: number;
  doorWidthCm: number;
  doorCount: number;
  windowHeightCm: number;
  windowWidthCm: number;
  windowCount: number;
  coats: number;
  efficiencyM2PerL: number;
  pricePerL: number | null;
}): PaintResult {
  if (
    !(input.lengthM > 0) ||
    !(input.widthM > 0) ||
    !(input.ceilingHeightM > 0)
  ) {
    throw new Error('Room dimensions must be positive');
  }
  if (
    input.doorCount < 0 ||
    input.windowCount < 0 ||
    !Number.isInteger(input.doorCount) ||
    !Number.isInteger(input.windowCount)
  ) {
    throw new Error('Door and window counts must be non-negative integers');
  }
  if (!(input.coats > 0) || !(input.efficiencyM2PerL > 0)) {
    throw new Error('Coats and paint efficiency must be positive');
  }

  const wallAreaM2 =
    2 * (input.lengthM + input.widthM) * input.ceilingHeightM;
  const doorAreaM2 =
    (input.doorHeightCm / 100) *
    (input.doorWidthCm / 100) *
    input.doorCount;
  const windowAreaM2 =
    (input.windowHeightCm / 100) *
    (input.windowWidthCm / 100) *
    input.windowCount;
  const paintAreaM2 = Math.max(0, wallAreaM2 - doorAreaM2 - windowAreaM2);
  const paintLiters = (paintAreaM2 * input.coats) / input.efficiencyM2PerL;
  const totalCost =
    input.pricePerL === null ? null : paintLiters * input.pricePerL;

  return {
    wallAreaM2: round(wallAreaM2, 4),
    doorAreaM2: round(doorAreaM2, 4),
    windowAreaM2: round(windowAreaM2, 4),
    paintAreaM2: round(paintAreaM2, 4),
    paintLiters: round(paintLiters, 4),
    totalCost: totalCost === null ? null : round(totalCost, 2),
    interpretation: `Paint ${round(paintAreaM2, 2)} m² over ${input.coats} coat(s) → ${round(paintLiters, 2)} L.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
