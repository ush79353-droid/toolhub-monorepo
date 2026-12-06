/**
 * Glass sheet weight (Omni Construction Glass Weight).
 *
 * volume = area × thickness
 * weight = density × volume × quantity
 *
 * With cm and g/cm³: weight_g = density × volume_cm³; kg = g/1000.
 * Thickness input mm → cm (/10).
 *
 * Omni aquarium sample: window glass 40×40×12 mm ×5 → 24.096 kg.
 * Annealed default density 2.5 g/cm³.
 */

import type { GlassShape, GlassWeightResult } from './types';

export const SOURCE_NOTE =
  'Omni glass weight: density × area × thickness × quantity (Omni density table).';

export const DISCLAIMER =
  'Educational glass weight estimate. Coatings, frames, and tempering process can vary mass.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateGlassWeight(input: {
  densityGPerCm3: number;
  shape: GlassShape;
  heightCm: number | null;
  widthCm: number | null;
  diameterCm: number | null;
  thicknessMm: number;
  quantity: number;
}): GlassWeightResult {
  if (!(input.densityGPerCm3 > 0)) throw new Error('Density must be positive');
  if (!(input.thicknessMm > 0)) throw new Error('Thickness must be positive');
  if (!(input.quantity > 0) || !Number.isFinite(input.quantity)) {
    throw new Error('Quantity must be positive');
  }

  let areaCm2: number;
  if (input.shape === 'rectangular') {
    if (
      input.heightCm === null ||
      input.widthCm === null ||
      !(input.heightCm > 0) ||
      !(input.widthCm > 0)
    ) {
      throw new Error('Height and width must be positive');
    }
    areaCm2 = input.heightCm * input.widthCm;
  } else {
    if (input.diameterCm === null || !(input.diameterCm > 0)) {
      throw new Error('Diameter must be positive');
    }
    const r = input.diameterCm / 2;
    areaCm2 = Math.PI * r * r;
  }

  const thicknessCm = input.thicknessMm / 10;
  const volumeCm3 = areaCm2 * thicknessCm;
  const weightPerPieceG = input.densityGPerCm3 * volumeCm3;
  const weightPerPieceKg = weightPerPieceG / 1000;
  const totalWeightKg = weightPerPieceKg * input.quantity;

  return {
    densityGPerCm3: round(input.densityGPerCm3, 6),
    areaCm2: round(areaCm2, 4),
    volumeCm3: round(volumeCm3, 4),
    weightPerPieceKg: round(weightPerPieceKg, 6),
    totalWeightKg: round(totalWeightKg, 6),
    quantity: input.quantity,
    interpretation: `${round(totalWeightKg, 3)} kg total (${round(weightPerPieceKg, 3)} kg × ${input.quantity}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
