/**
 * Paver bedding sand volume/weight/cost.
 * area = (W_cm/100)*(L_cm/100) or entered m²
 * volume = area × (depth_cm/100)
 * tonnes = density(kg/m³) × volume / 1000
 * cost = tonnes × PKR/t  OR  volume × PKR/m³
 * Default density 1602 kg/m³ (Omni).
 */

import type { PaverSandResult } from './types';

export const DEFAULT_DENSITY = 1602;

export const SOURCE_NOTE =
  'Volume = area × depth; tonnes = density × volume / 1000. Default sand density 1602 kg/m³.';

export const DISCLAIMER =
  'Educational estimate. Compaction and waste can change real sand orders.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePaverSand(input: {
  areaM2: number;
  depthCm: number;
  densityKgPerM3: number;
  pricePerTonne: number | null;
  pricePerM3: number | null;
}): PaverSandResult {
  if (!(input.areaM2 > 0) || !(input.depthCm > 0)) {
    throw new Error('Area and depth must be positive');
  }
  if (!(input.densityKgPerM3 > 0)) {
    throw new Error('Density must be positive');
  }

  const volumeM3 = input.areaM2 * (input.depthCm / 100);
  const weightTonnes = (input.densityKgPerM3 * volumeM3) / 1000;

  let totalCost: number | null = null;
  if (input.pricePerTonne !== null) {
    totalCost = weightTonnes * input.pricePerTonne;
  } else if (input.pricePerM3 !== null) {
    totalCost = volumeM3 * input.pricePerM3;
  }

  return {
    areaM2: round(input.areaM2, 4),
    volumeM3: round(volumeM3, 6),
    weightTonnes: round(weightTonnes, 6),
    totalCost: totalCost === null ? null : round(totalCost, 2),
    interpretation: `${round(volumeM3, 3)} m³ sand ≈ ${round(weightTonnes, 3)} t at ${input.densityKgPerM3} kg/m³.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
