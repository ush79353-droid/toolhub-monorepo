/**
 * Lumber (beam/plank) green weight (Omni Construction Lumber Weight).
 *
 * volume = L × W × T
 * weight = density × volume × quantity
 *
 * Densities from Omni lumber-weight air-dry chart. Prompt default species:
 * Alder red ≈ 28 lb/ft³ → 448.5 kg/m³.
 */

import type { LumberWeightResult } from './types';

export const SOURCE_NOTE =
  'Omni lumber weight: mass = ρ × L × W × T × n (air-dry species chart).';

export const DISCLAIMER =
  'Educational weight estimate. Moisture and actual finished sizes vary.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateLumberWeight(input: {
  densityKgM3: number;
  lengthM: number;
  widthM: number;
  thicknessM: number;
  quantity: number;
}): LumberWeightResult {
  if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive');
  if (!(input.lengthM > 0) || !(input.widthM > 0) || !(input.thicknessM > 0)) {
    throw new Error('Length, width, and thickness must be positive');
  }
  if (!(input.quantity > 0)) throw new Error('Quantity must be positive');

  const volumePerPieceM3 = input.lengthM * input.widthM * input.thicknessM;
  const weightPerPieceKg = volumePerPieceM3 * input.densityKgM3;
  const totalVolumeM3 = volumePerPieceM3 * input.quantity;
  const totalWeightKg = weightPerPieceKg * input.quantity;

  return {
    densityKgM3: round(input.densityKgM3, 4),
    volumePerPieceM3: round(volumePerPieceM3, 6),
    weightPerPieceKg: round(weightPerPieceKg, 4),
    quantity: round(input.quantity, 4),
    totalVolumeM3: round(totalVolumeM3, 6),
    totalWeightKg: round(totalWeightKg, 4),
    interpretation: `${round(totalWeightKg, 2)} kg · ${round(totalVolumeM3, 4)} m³ (${input.quantity} pcs @ ${round(input.densityKgM3, 1)} kg/m³).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
