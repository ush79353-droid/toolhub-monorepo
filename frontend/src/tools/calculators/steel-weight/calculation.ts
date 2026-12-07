/**
 * Steel weight (Omni).
 * Cross-section area (mm²) × length (mm) = volume (mm³)
 * mass = density × (volumeMm3 / 1e9) × quantity
 */

import {
  STEEL_TYPES,
  type SteelShape,
  type SteelTypeId,
  type SteelWeightResult,
} from './types';

export const SOURCE_NOTE =
  'Omni steel weight: mass = density × volume × quantity; round bar A=πD²/4.';

export const DISCLAIMER =
  'Educational mill-weight estimate. Confirm alloy density with supplier data.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function densityFor(steelType: SteelTypeId): number {
  const row = STEEL_TYPES.find((t) => t.id === steelType);
  if (!row) throw new Error('Unknown steel type');
  return row.densityKgM3;
}

/** Cross-sectional area in mm² (plate uses face area instead). */
export function sectionAreaMm2(input: {
  shape: SteelShape;
  diameterMm?: number;
  sideMm?: number;
  widthMm?: number;
  heightMm?: number;
  wallMm?: number;
}): number {
  switch (input.shape) {
    case 'roundBar': {
      const d = input.diameterMm!;
      if (!(d > 0)) throw new Error('Diameter must be positive');
      return (Math.PI * d * d) / 4;
    }
    case 'squareBar': {
      const a = input.sideMm!;
      if (!(a > 0)) throw new Error('Side must be positive');
      return a * a;
    }
    case 'rectangularBar': {
      const w = input.widthMm!;
      const h = input.heightMm!;
      if (!(w > 0) || !(h > 0)) throw new Error('Width and height must be positive');
      return w * h;
    }
    case 'hexBar': {
      // Regular hexagon area = (3√3/2) × side² (side = flat-to-flat / √3)
      const flat = input.diameterMm!;
      if (!(flat > 0)) throw new Error('Flat-to-flat must be positive');
      const side = flat / Math.sqrt(3);
      return ((3 * Math.sqrt(3)) / 2) * side * side;
    }
    case 'circularTube': {
      const od = input.diameterMm!;
      const t = input.wallMm!;
      if (!(od > 0) || !(t > 0)) throw new Error('OD and wall must be positive');
      if (2 * t >= od) throw new Error('Wall thickness too large for OD');
      const id = od - 2 * t;
      return (Math.PI / 4) * (od * od - id * id);
    }
    case 'plate': {
      const w = input.widthMm!;
      const h = input.heightMm!;
      if (!(w > 0) || !(h > 0)) throw new Error('Plate sides must be positive');
      return w * h;
    }
    default:
      throw new Error('Unsupported shape');
  }
}

export function calculateSteelWeight(input: {
  steelType: SteelTypeId;
  shape: SteelShape;
  diameterMm?: number;
  sideMm?: number;
  widthMm?: number;
  heightMm?: number;
  wallMm?: number;
  lengthMm: number;
  thicknessMm?: number;
  quantity: number;
}): SteelWeightResult {
  if (!(input.lengthMm > 0) && input.shape !== 'plate') {
    throw new Error('Length must be positive');
  }
  if (!(input.quantity > 0) || !Number.isInteger(input.quantity)) {
    throw new Error('Quantity must be a positive whole number');
  }

  const densityKgM3 = densityFor(input.steelType);
  let areaMm2: number;
  let volumeMm3: number;

  if (input.shape === 'plate') {
    const thickness = input.thicknessMm!;
    if (!(thickness > 0)) throw new Error('Thickness must be positive');
    areaMm2 = sectionAreaMm2(input);
    volumeMm3 = areaMm2 * thickness;
  } else {
    areaMm2 = sectionAreaMm2(input);
    volumeMm3 = areaMm2 * input.lengthMm;
  }

  const volumeM3 = volumeMm3 / 1e9;
  const weightPerPieceKg = densityKgM3 * volumeM3;
  const totalWeightKg = weightPerPieceKg * input.quantity;

  return {
    densityKgM3,
    areaMm2: round(areaMm2, 4),
    volumeMm3: round(volumeMm3, 4),
    weightPerPieceKg: round(weightPerPieceKg, 4),
    totalWeightKg: round(totalWeightKg, 4),
    interpretation: `${input.quantity} × ${round(weightPerPieceKg, 3)} kg = ${round(totalWeightKg, 3)} kg.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
