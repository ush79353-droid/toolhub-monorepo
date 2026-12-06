/**
 * Pea gravel volume / weight / cost (Omni Construction Pea Gravel).
 *
 * volume = length × width × depth
 * weight = volume × density
 *
 * Density: Omni FAQ 111.6 lb/ft³ ≈ 1,788 kg/m³ (also Omni river-rock pea gravel).
 * Sample walkway (related Omni): 10×0.8 m × 7.5 cm → 0.6 m³ → 1,072.8 kg.
 */

import { PEA_GRAVEL_DENSITY_KG_M3, type PeaGravelResult } from './types';

export const SOURCE_NOTE =
  'Omni pea gravel: V=L×W×d; mass=V×ρ. ρ = 1,788 kg/m³ (111.6 lb/ft³).';

export const DISCLAIMER =
  'Educational estimate. Bulk density varies with moisture and compaction.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePeaGravel(input: {
  lengthM: number;
  widthM: number;
  depthCm: number;
  pricePerTonne: number | null;
  pricePerM3: number | null;
  densityKgM3?: number;
}): PeaGravelResult {
  const density = input.densityKgM3 ?? PEA_GRAVEL_DENSITY_KG_M3;
  if (!(density > 0)) throw new Error('Density must be positive');
  if (!(input.lengthM > 0) || !(input.widthM > 0)) {
    throw new Error('Length and width must be positive');
  }
  if (!(input.depthCm > 0)) throw new Error('Depth must be positive');

  const areaM2 = input.lengthM * input.widthM;
  const volumeM3 = areaM2 * (input.depthCm / 100);
  const weightKg = volumeM3 * density;
  const weightT = weightKg / 1000;

  let totalCostPkr: number | null = null;
  let costBasis: 'tonne' | 'm3' | null = null;
  if (input.pricePerTonne !== null && input.pricePerTonne >= 0) {
    totalCostPkr = round(weightT * input.pricePerTonne, 2);
    costBasis = 'tonne';
  } else if (input.pricePerM3 !== null && input.pricePerM3 >= 0) {
    totalCostPkr = round(volumeM3 * input.pricePerM3, 2);
    costBasis = 'm3';
  }

  return {
    densityKgM3: round(density, 4),
    areaM2: round(areaM2, 6),
    volumeM3: round(volumeM3, 6),
    weightKg: round(weightKg, 4),
    weightT: round(weightT, 6),
    totalCostPkr,
    costBasis,
    interpretation: `${round(volumeM3, 3)} m³ · ${round(weightT, 3)} t${
      totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
