/**
 * Gravel driveway (Omni Gravel Driveway Calculator).
 * volume = L × W × depth_m
 * weight = volume × density (default 1.25 t/m³)
 * cost = volume × price_per_m³
 * FAQ: 100 m × 3 m × 15 cm → 45 m³ → 56.25 t → $900 at $20/m³
 * Source: https://www.omnicalculator.com/construction/gravel-driveway
 */

import type { GravelDrivewayResult } from './types';

export const SOURCE_NOTE =
  'Omni gravel driveway: V=L×W×depth; weight=V×1.25 t/m³ (editable); cost=V×price.';

export const DISCLAIMER =
  'Educational material takeoff. Confirm supplier density and delivered price.';

/** Omni default crushed stone density for this calculator. */
export const DEFAULT_DENSITY_T_PER_M3 = 1.25;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateGravelDriveway(input: {
  lengthM: number;
  widthM: number;
  depthCm: number;
  densityTPerM3?: number;
  pricePerM3?: number | null;
}): GravelDrivewayResult {
  const { lengthM, widthM, depthCm } = input;
  if (!(lengthM > 0) || !(widthM > 0) || !(depthCm > 0)) {
    throw new Error('Length, width, and depth must be positive.');
  }
  const density =
    input.densityTPerM3 === undefined
      ? DEFAULT_DENSITY_T_PER_M3
      : input.densityTPerM3;
  if (!(density > 0)) throw new Error('Density must be positive.');

  const depthM = depthCm / 100;
  const areaM2 = lengthM * widthM;
  const volumeM3 = areaM2 * depthM;
  const weightT = volumeM3 * density;
  const price =
    input.pricePerM3 === undefined || input.pricePerM3 === null
      ? null
      : input.pricePerM3;
  if (price !== null && price < 0) {
    throw new Error('Price must be non-negative.');
  }
  const totalCost = price === null ? null : volumeM3 * price;

  return {
    areaM2: round(areaM2, 6),
    volumeM3: round(volumeM3, 6),
    densityTPerM3: round(density, 6),
    weightT: round(weightT, 4),
    pricePerM3: price === null ? null : round(price, 4),
    totalCost: totalCost === null ? null : round(totalCost, 2),
    interpretation:
      totalCost === null
        ? `${round(volumeM3, 3)} m³ · ${round(weightT, 2)} t.`
        : `${round(volumeM3, 3)} m³ · ${round(weightT, 2)} t · cost ${round(totalCost, 2)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
