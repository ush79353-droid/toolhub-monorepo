/**
 * Stone weight (Omni Stone Weight Calculator).
 * circular: A=πr²; rectangular: A=L×W
 * V=A×thickness; mass=density×V×count; tonnes=kg/1000
 */

import type { StoneShape, StoneWeightResult } from './types';

export const SOURCE_NOTE =
  'Omni stone: volume=area×thickness; weight=density×volume×count; mid-range rock densities.';

export const DISCLAIMER =
  'Educational estimate. Stone density varies with porosity and moisture.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateStoneWeight(input: {
  shape: StoneShape;
  radiusM?: number;
  lengthM?: number;
  widthM?: number;
  thicknessM: number;
  quantity: number;
  densityKgM3: number;
  pricePerTonne: number | null;
}): StoneWeightResult {
  if (!(input.thicknessM > 0)) throw new Error('Thickness must be positive');
  if (!(input.quantity > 0) || !Number.isInteger(input.quantity)) {
    throw new Error('Quantity must be a positive whole number');
  }
  if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive');

  let areaM2: number;
  if (input.shape === 'circular') {
    const r = input.radiusM!;
    if (!(r > 0)) throw new Error('Radius must be positive');
    areaM2 = Math.PI * r * r;
  } else {
    const L = input.lengthM!;
    const W = input.widthM!;
    if (!(L > 0) || !(W > 0)) throw new Error('Length and width must be positive');
    areaM2 = L * W;
  }

  const volumeM3 = areaM2 * input.thicknessM;
  const weightKg = input.densityKgM3 * volumeM3;
  const totalWeightKg = weightKg * input.quantity;
  const totalWeightT = totalWeightKg / 1000;
  const totalCost =
    input.pricePerTonne == null
      ? null
      : round(totalWeightT * input.pricePerTonne, 2);

  return {
    areaM2: round(areaM2, 6),
    volumeM3: round(volumeM3, 6),
    densityKgM3: round(input.densityKgM3, 4),
    weightKg: round(weightKg, 4),
    totalWeightKg: round(totalWeightKg, 4),
    totalWeightT: round(totalWeightT, 6),
    totalCost,
    interpretation:
      `${input.quantity} piece(s) · ${round(totalWeightT, 4)} t` +
      (totalCost == null ? '' : ` · cost ${totalCost}`),
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
