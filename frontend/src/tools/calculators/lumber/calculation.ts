/**
 * Lumber volume / length / cost (Omni Construction Lumber).
 *
 * volumePerPiece = L × W × thickness
 * totalVolume = volumePerPiece × count
 * totalLength = L × count
 * totalCost = pricePerPiece × count (optional)
 *
 * Omni FAQ: 10 boards 2×0.3×0.05 m → 0.3 m³.
 */

import type { LumberResult } from './types';

export const SOURCE_NOTE =
  'Omni lumber: V=L×W×T×n; total length=L×n; optional price per piece.';

export const DISCLAIMER =
  'Educational lumber takeoff. Nominal vs actual sizes and waste are not included.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateLumber(input: {
  lengthM: number;
  widthM: number;
  thicknessM: number;
  quantity: number;
  pricePerPiece: number | null;
}): LumberResult {
  if (!(input.lengthM > 0) || !(input.widthM > 0) || !(input.thicknessM > 0)) {
    throw new Error('Length, width, and thickness must be positive');
  }
  if (!(input.quantity > 0)) throw new Error('Quantity must be positive');

  const volumePerPieceM3 = input.lengthM * input.widthM * input.thicknessM;
  const totalVolumeM3 = volumePerPieceM3 * input.quantity;
  const totalLengthM = input.lengthM * input.quantity;
  const totalCostPkr =
    input.pricePerPiece === null
      ? null
      : round(input.pricePerPiece * input.quantity, 2);

  return {
    volumePerPieceM3: round(volumePerPieceM3, 6),
    totalVolumeM3: round(totalVolumeM3, 6),
    totalLengthM: round(totalLengthM, 6),
    quantity: round(input.quantity, 4),
    totalCostPkr,
    interpretation: `${round(totalVolumeM3, 3)} m³ · ${round(totalLengthM, 2)} m total length (${input.quantity} pcs)${
      totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
