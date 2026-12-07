/**
 * Rock fill volume / weight (Omni Rock Calculator).
 *
 * Rectangular: V = L × W × depth
 * weight = V × ρ (Rock Gravel ρ = 1,800 kg/m³)
 * finalWeight = weight × (1 + waste%) when waste enabled
 */

import { ROCK_GRAVEL_DENSITY_KG_M3, type RockResult } from './types';

export const SOURCE_NOTE =
  'Omni rock: V=L×W×d; mass=V×ρ; final mass with optional waste. Rock gravel ρ=1,800 kg/m³.';

export const DISCLAIMER =
  'Educational landscaping estimate. Density varies by rock type and moisture.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRock(input: {
  lengthM: number;
  widthM: number;
  depthCm: number;
  wastePct: number;
  pricePerTonne: number | null;
  densityKgM3?: number;
}): RockResult {
  const density = input.densityKgM3 ?? ROCK_GRAVEL_DENSITY_KG_M3;
  if (!(density > 0)) throw new Error('Density must be positive');
  if (!(input.lengthM > 0) || !(input.widthM > 0)) {
    throw new Error('Length and width must be positive');
  }
  if (!(input.depthCm > 0)) throw new Error('Depth must be positive');
  if (input.wastePct < 0) throw new Error('Waste percent must be non-negative');

  const areaM2 = input.lengthM * input.widthM;
  const volumeM3 = areaM2 * (input.depthCm / 100);
  const weightKg = volumeM3 * density;
  const finalWeightKg = weightKg * (1 + input.wastePct / 100);
  const weightT = weightKg / 1000;
  const finalWeightT = finalWeightKg / 1000;

  const totalCostPkr =
    input.pricePerTonne === null
      ? null
      : round(finalWeightT * input.pricePerTonne, 2);

  return {
    densityKgM3: round(density, 4),
    areaM2: round(areaM2, 6),
    volumeM3: round(volumeM3, 6),
    weightKg: round(weightKg, 4),
    weightT: round(weightT, 6),
    finalWeightKg: round(finalWeightKg, 4),
    finalWeightT: round(finalWeightT, 6),
    totalCostPkr,
    interpretation: `${round(volumeM3, 3)} m³ · ${round(weightT, 3)} t` +
      (input.wastePct > 0
        ? ` · final ${round(finalWeightT, 3)} t with waste`
        : '') +
      (totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`) +
      '.',
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
