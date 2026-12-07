/**
 * Pool volume (Omni Pool Calculator).
 * avgDepth = (d1+d2)/2
 * Rectangle: V = L×W×avgDepth
 * Oval: V = (π×L×W/4)×avgDepth
 * Volume in litres = V_m³ × 1000
 * Source: https://www.omnicalculator.com/construction/pool
 */

import type { PoolResult, PoolShape } from './types';

export const SOURCE_NOTE =
  'Omni pool: avg depth (d1+d2)/2; rectangle L×W; oval πLW/4.';

export const DISCLAIMER =
  'Educational fill estimate assuming gradual depth change end-to-end.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePool(input: {
  shape: PoolShape;
  lengthM: number;
  widthM: number;
  depth1M: number;
  depth2M: number;
  waterPricePerL?: number | null;
}): PoolResult {
  const { shape, lengthM, widthM, depth1M, depth2M } = input;
  if (!(lengthM > 0) || !(widthM > 0)) {
    throw new Error('Length and width must be positive.');
  }
  if (!(depth1M > 0) || !(depth2M > 0)) {
    throw new Error('Both depths must be positive.');
  }
  const avgDepthM = (depth1M + depth2M) / 2;
  const areaM2 =
    shape === 'oval'
      ? (Math.PI * lengthM * widthM) / 4
      : lengthM * widthM;
  const volumeM3 = areaM2 * avgDepthM;
  const volumeL = volumeM3 * 1000;
  const price = input.waterPricePerL ?? null;
  if (price !== null && price < 0) {
    throw new Error('Water price must be non-negative.');
  }

  return {
    shape,
    areaM2: round(areaM2, 6),
    avgDepthM: round(avgDepthM, 6),
    volumeL: round(volumeL, 4),
    waterPricePerL: price === null ? null : round(price, 6),
    waterCost: price === null ? null : round(volumeL * price, 2),
    interpretation: `${round(volumeL, 1)} L (${shape}, avg depth ${round(avgDepthM, 3)} m).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
