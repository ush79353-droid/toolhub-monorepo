/**
 * Steel plate weight (Omni).
 * area (cm²) × thickness (cm) = volume (cm³)
 * mass = density (kg/m³) × volume (m³) × quantity
 * Carbon steel default density = 7,840 kg/m³.
 */

import { STEEL_TYPES, type PlateShape, type SteelPlateWeightResult, type SteelTypeId } from './types';

export const SOURCE_NOTE =
  'Omni steel plate: weight = density × volume × quantity; volume = area × thickness.';

export const DISCLAIMER =
  'Educational mill-weight estimate. Actual plate weight varies with tolerance and alloy.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function densityFor(steelType: SteelTypeId): number {
  const row = STEEL_TYPES.find((t) => t.id === steelType);
  if (!row) throw new Error('Unknown steel type');
  return row.densityKgM3;
}

export function plateAreaCm2(input: {
  shape: PlateShape;
  lengthCm?: number;
  widthCm?: number;
  sideCm?: number;
  diameterCm?: number;
  areaCm2?: number;
}): number {
  switch (input.shape) {
    case 'rectangle': {
      const L = input.lengthCm!;
      const W = input.widthCm!;
      if (!(L > 0) || !(W > 0)) throw new Error('Length and width must be positive');
      return L * W;
    }
    case 'square': {
      const s = input.sideCm!;
      if (!(s > 0)) throw new Error('Side must be positive');
      return s * s;
    }
    case 'circular': {
      const d = input.diameterCm!;
      if (!(d > 0)) throw new Error('Diameter must be positive');
      return Math.PI * (d / 2) ** 2;
    }
    case 'other': {
      const a = input.areaCm2!;
      if (!(a > 0)) throw new Error('Area must be positive');
      return a;
    }
    default:
      throw new Error('Unsupported plate shape');
  }
}

export function calculateSteelPlateWeight(input: {
  steelType: SteelTypeId;
  shape: PlateShape;
  lengthCm?: number;
  widthCm?: number;
  sideCm?: number;
  diameterCm?: number;
  areaCm2?: number;
  thicknessCm: number;
  quantity: number;
}): SteelPlateWeightResult {
  if (!(input.thicknessCm > 0)) throw new Error('Thickness must be positive');
  if (!(input.quantity > 0) || !Number.isInteger(input.quantity)) {
    throw new Error('Quantity must be a positive whole number');
  }

  const densityKgM3 = densityFor(input.steelType);
  const areaCm2 = plateAreaCm2(input);
  const volumeCm3 = areaCm2 * input.thicknessCm;
  const volumeM3 = volumeCm3 / 1e6;
  const weightPerPieceKg = densityKgM3 * volumeM3;
  const totalWeightKg = weightPerPieceKg * input.quantity;

  return {
    densityKgM3,
    areaCm2: round(areaCm2, 4),
    volumeCm3: round(volumeCm3, 4),
    volumeM3: round(volumeM3, 8),
    weightPerPieceKg: round(weightPerPieceKg, 4),
    totalWeightKg: round(totalWeightKg, 4),
    interpretation: `${input.quantity} × ${round(weightPerPieceKg, 2)} kg = ${round(totalWeightKg, 2)} kg total.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
