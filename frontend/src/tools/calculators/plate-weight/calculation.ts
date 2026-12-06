/**
 * Plate weight (Omni Construction Plate Weight).
 *
 * weight = area × thickness × density × quantity
 *
 * Prompt default: Silver 10,500 kg/m³ (= 10.5 g/cm³).
 * Omni lead sample: 0.8×2.4×0.005 m × 11,340 → 108.864 kg per plate.
 */

import type { PlateShapeId, PlateWeightResult } from './types';

export const SOURCE_NOTE =
  'Omni plate weight: mass = area × thickness × ρ × n. Silver ρ = 10,500 kg/m³.';

export const DISCLAIMER =
  'Educational estimate. Mill tolerances and coatings change real plate mass.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePlateWeight(input: {
  densityKgM3: number;
  shape: PlateShapeId;
  lengthCm: number | null;
  widthCm: number | null;
  diameterCm: number | null;
  thicknessCm: number;
  quantity: number;
}): PlateWeightResult {
  if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive');
  if (!(input.thicknessCm > 0)) throw new Error('Thickness must be positive');
  if (!(input.quantity > 0)) throw new Error('Quantity must be positive');

  let areaCm2: number;
  if (input.shape === 'rectangular') {
    if (
      input.lengthCm === null ||
      input.widthCm === null ||
      !(input.lengthCm > 0) ||
      !(input.widthCm > 0)
    ) {
      throw new Error('Length and width must be positive');
    }
    areaCm2 = input.lengthCm * input.widthCm;
  } else {
    if (input.diameterCm === null || !(input.diameterCm > 0)) {
      throw new Error('Diameter must be positive');
    }
    const r = input.diameterCm / 2;
    areaCm2 = Math.PI * r * r;
  }

  const volumeCm3 = areaCm2 * input.thicknessCm;
  const densityGCm3 = input.densityKgM3 / 1000;
  const weightPerPlateKg = (volumeCm3 * densityGCm3) / 1000;
  const totalWeightKg = weightPerPlateKg * input.quantity;

  return {
    densityKgM3: round(input.densityKgM3, 4),
    areaCm2: round(areaCm2, 6),
    volumeCm3: round(volumeCm3, 6),
    weightPerPlateKg: round(weightPerPlateKg, 6),
    quantity: round(input.quantity, 4),
    totalWeightKg: round(totalWeightKg, 6),
    interpretation: `${round(totalWeightKg, 3)} kg for ${input.quantity} plate(s) (${round(volumeCm3, 2)} cm³ each).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
