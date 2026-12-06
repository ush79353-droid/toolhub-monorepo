/**
 * Flooring material area and cost (Omni Construction Flooring).
 *
 * roomArea = length × width
 * materialArea = roomArea × (1 + waste%/100)
 * totalCost = materialArea × price per m²
 *
 * Omni dining-room sample (ft): 16×13 → 208; +5% → 218.4; ×$2.59 → $565.656.
 * Prompt units: meters and optional PKR/m² (denomination only; no FX).
 */

import type { FlooringResult } from './types';

export const SOURCE_NOTE =
  'Omni flooring: material area = room area × (1 + waste%); cost = material area × unit price.';

export const DISCLAIMER =
  'Educational material estimate. Labor, underlayment, and trim are not included.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFlooring(input: {
  lengthM: number;
  widthM: number;
  wastePercent: number;
  pricePerM2: number | null;
}): FlooringResult {
  if (!(input.lengthM > 0) || !(input.widthM > 0)) {
    throw new Error('Length and width must be positive');
  }
  if (!(input.wastePercent >= 0)) {
    throw new Error('Waste factor cannot be negative');
  }
  const roomAreaM2 = input.lengthM * input.widthM;
  const materialAreaM2 = roomAreaM2 * (1 + input.wastePercent / 100);
  const totalCostPkr =
    input.pricePerM2 === null
      ? null
      : round(materialAreaM2 * input.pricePerM2, 2);
  return {
    roomAreaM2: round(roomAreaM2, 6),
    wastePercent: input.wastePercent,
    materialAreaM2: round(materialAreaM2, 6),
    pricePerM2: input.pricePerM2,
    totalCostPkr,
    interpretation: `${round(roomAreaM2, 2)} m² + ${input.wastePercent}% waste → ${round(materialAreaM2, 2)} m²${
      totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
