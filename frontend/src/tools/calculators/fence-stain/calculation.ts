/**
 * Fence Stain (Omni / prompt).
 * face = L × H
 * box style multiplies face by 1.5
 * sides: one=1, both=2
 * coats: transparent=1, solid=2
 * stainArea = face × style × sides × coats
 * liters = stainArea / coverage (default 8 m²/L)
 * cost = liters × price/L
 */

import type { FenceStainResult, FenceStainType, StainFinish, StainSides } from './types';

export const SOURCE_NOTE =
  'Omni fence stain: L×H×sides×coats (×1.5 box); liters=area/coverage.';

export const DISCLAIMER =
  'Educational stain estimate. Weathered wood and brand coverage can change volume.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFenceStain(input: {
  fenceType: FenceStainType;
  lengthM: number;
  heightM: number;
  sides: StainSides;
  finish: StainFinish;
  coverageM2PerL: number;
  pricePerL: number | null;
}): FenceStainResult {
  if (!(input.lengthM > 0) || !(input.heightM > 0)) {
    throw new Error('Fence length and height must be positive');
  }
  if (!(input.coverageM2PerL > 0)) {
    throw new Error('Coverage must be positive');
  }

  const faceAreaM2 = input.lengthM * input.heightM;
  const styleFactor = input.fenceType === 'box' ? 1.5 : 1;
  const sideFactor = input.sides === 'both' ? 2 : 1;
  const coats = input.finish === 'solid' ? 2 : 1;
  const stainAreaM2 = faceAreaM2 * styleFactor * sideFactor * coats;
  const liters = stainAreaM2 / input.coverageM2PerL;
  const totalCost =
    input.pricePerL === null ? null : liters * input.pricePerL;

  return {
    faceAreaM2: round(faceAreaM2, 4),
    stainAreaM2: round(stainAreaM2, 4),
    coats,
    liters: round(liters, 4),
    totalCost: totalCost === null ? null : round(totalCost, 2),
    interpretation: `${round(liters, 2)} L of stain for ${round(stainAreaM2, 2)} m² (${coats} coat${coats === 1 ? '' : 's'}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
