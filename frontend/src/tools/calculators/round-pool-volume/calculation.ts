/**
 * Round / oval pool volume (Omni Round Pool Volume).
 * Round: V = π(d/2)² × avgDepth
 * Oval: V = (π×L×W/4) × avgDepth
 * Above-ground: single depth; in-ground: avg of two depths
 * Litres = V_m³ × 1000
 * Source: https://www.omnicalculator.com/construction/round-pool-volume
 */

import type {
  PoolShape,
  PoolType,
  RoundPoolVolumeResult,
} from './types';

export const SOURCE_NOTE =
  'Omni round/oval pool: πr²h or πLW/4×avg depth; litres = m³×1000.';

export const DISCLAIMER =
  'Educational fill estimate. Leave freeboard; verify manufacturer capacity.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRoundPoolVolume(input: {
  poolType: PoolType;
  shape: PoolShape;
  diameterM: number;
  widthM?: number | null;
  depthM?: number | null;
  depth1M?: number | null;
  depth2M?: number | null;
  waterPricePerL?: number | null;
}): RoundPoolVolumeResult {
  const { poolType, shape, diameterM } = input;
  if (!(diameterM > 0)) throw new Error('Diameter/length must be positive.');

  let avgDepth: number;
  if (poolType === 'aboveGround') {
    if (input.depthM == null || !(input.depthM > 0)) {
      throw new Error('Depth must be positive.');
    }
    avgDepth = input.depthM;
  } else {
    if (
      input.depth1M == null ||
      !(input.depth1M > 0) ||
      input.depth2M == null ||
      !(input.depth2M > 0)
    ) {
      throw new Error('Both depths must be positive.');
    }
    avgDepth = (input.depth1M + input.depth2M) / 2;
  }

  let areaM2: number;
  if (shape === 'round') {
    areaM2 = (Math.PI * diameterM * diameterM) / 4;
  } else {
    const w = input.widthM;
    if (w == null || !(w > 0)) throw new Error('Width must be positive.');
    areaM2 = (Math.PI * diameterM * w) / 4;
  }

  const volumeL = areaM2 * avgDepth * 1000;
  const price = input.waterPricePerL ?? null;
  if (price !== null && price < 0) {
    throw new Error('Water price must be non-negative.');
  }

  return {
    poolType,
    shape,
    volumeL: round(volumeL, 4),
    waterCost: price === null ? null : round(volumeL * price, 2),
    interpretation: `${round(volumeL, 1)} L (${shape}, ${poolType}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
