/**
 * Pond size / liner (Omni Pond Calculator).
 * Rectangle: area=L×W; Circle: π(d/2)²; Oval: π×(L/2)×(W/2)
 * volume_L = area_m² × depth_m × 1000
 * liner L = length + 2(depth+overlap); liner W = width + 2(depth+overlap)
 * (circle uses diameter for both axes)
 * Source: https://www.omnicalculator.com/construction/pond
 */

import type { PondResult, PondShape } from './types';

export const SOURCE_NOTE =
  'Omni pond: area×depth→litres; liner = size + 2(depth+overlap) each side.';

export const DISCLAIMER =
  'Educational excavation/liner estimate. Confirm site slopes and liner grade.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePond(input: {
  shape: PondShape;
  lengthM?: number;
  widthM?: number;
  diameterM?: number;
  depthM: number;
  overlapM: number;
  linerPricePerM2?: number | null;
  waterPricePerL?: number | null;
}): PondResult {
  const { shape, depthM, overlapM } = input;
  if (!(depthM > 0)) throw new Error('Depth must be positive.');
  if (overlapM < 0) throw new Error('Overlap must be non-negative.');

  let pondAreaM2: number;
  let planLength: number;
  let planWidth: number;

  if (shape === 'circle') {
    const diameterM = input.diameterM;
    if (!(diameterM! > 0)) throw new Error('Diameter must be positive.');
    const r = diameterM! / 2;
    pondAreaM2 = Math.PI * r * r;
    planLength = diameterM!;
    planWidth = diameterM!;
  } else if (shape === 'oval') {
    const lengthM = input.lengthM;
    const widthM = input.widthM;
    if (!(lengthM! > 0) || !(widthM! > 0)) {
      throw new Error('Oval length and width must be positive.');
    }
    pondAreaM2 = Math.PI * (lengthM! / 2) * (widthM! / 2);
    planLength = lengthM!;
    planWidth = widthM!;
  } else {
    const lengthM = input.lengthM;
    const widthM = input.widthM;
    if (!(lengthM! > 0) || !(widthM! > 0)) {
      throw new Error('Length and width must be positive.');
    }
    pondAreaM2 = lengthM! * widthM!;
    planLength = lengthM!;
    planWidth = widthM!;
  }

  const volumeM3 = pondAreaM2 * depthM;
  const volumeL = volumeM3 * 1000;
  const add = 2 * (depthM + overlapM);
  const linerLengthM = planLength + add;
  const linerWidthM = planWidth + add;
  const linerAreaM2 = linerLengthM * linerWidthM;

  const linerPrice = input.linerPricePerM2 ?? null;
  const waterPrice = input.waterPricePerL ?? null;
  if (linerPrice !== null && linerPrice < 0) {
    throw new Error('Liner price must be non-negative.');
  }
  if (waterPrice !== null && waterPrice < 0) {
    throw new Error('Water price must be non-negative.');
  }

  return {
    shape,
    pondAreaM2: round(pondAreaM2, 6),
    volumeL: round(volumeL, 4),
    linerWidthM: round(linerWidthM, 6),
    linerLengthM: round(linerLengthM, 6),
    linerAreaM2: round(linerAreaM2, 6),
    overlapM: round(overlapM, 6),
    linerCost:
      linerPrice === null ? null : round(linerAreaM2 * linerPrice, 2),
    waterCost: waterPrice === null ? null : round(volumeL * waterPrice, 2),
    interpretation: `${round(pondAreaM2, 3)} m² · ${round(volumeL, 1)} L · liner ${round(linerAreaM2, 2)} m².`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
