/**
 * River rock volume / weight / cost (Omni River Rock Calculator).
 *
 * rawVolume = L × W × depth
 * volumeNeeded = rawVolume × (1 + waste%)
 * weight = volumeNeeded × density
 *
 * Standard river rock ρ = 1,425 kg/m³. Default waste 5%.
 * Omni pea-gravel geometry check: 10×0.8 m × 7.5 cm → 0.6 → 0.63 m³ with 5%.
 */

import { RIVER_ROCK_DENSITY_KG_M3, type RiverRockResult } from './types';

export const SOURCE_NOTE =
  'Omni river rock: V=(A×d)×(1+waste); mass=V×ρ. Standard ρ=1,425 kg/m³.';

export const DISCLAIMER =
  'Educational estimate. Bulk density varies with moisture and packing.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRiverRock(input: {
  lengthM: number;
  widthM: number;
  depthCm: number;
  wastePct: number;
  pricePerTonne: number | null;
  pricePerM3: number | null;
  densityKgM3?: number;
}): RiverRockResult {
  const density = input.densityKgM3 ?? RIVER_ROCK_DENSITY_KG_M3;
  if (!(density > 0)) throw new Error('Density must be positive');
  if (!(input.lengthM > 0) || !(input.widthM > 0)) {
    throw new Error('Length and width must be positive');
  }
  if (!(input.depthCm > 0)) throw new Error('Depth must be positive');
  if (input.wastePct < 0) throw new Error('Waste percent must be non-negative');

  const areaM2 = input.lengthM * input.widthM;
  const rawVolumeM3 = areaM2 * (input.depthCm / 100);
  const volumeM3 = rawVolumeM3 * (1 + input.wastePct / 100);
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
    rawVolumeM3: round(rawVolumeM3, 6),
    volumeM3: round(volumeM3, 6),
    weightKg: round(weightKg, 4),
    weightT: round(weightT, 6),
    totalCostPkr,
    costBasis,
    interpretation: `${round(volumeM3, 3)} m³ needed · ${round(weightT, 3)} t${
      totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
