/**
 * Limestone volume / weight / cost (Omni Construction Limestone).
 *
 * volume = length × width × depth
 * volumeNeeded = volume × (1 + waste%/100)
 * weight = volumeNeeded × density
 *
 * Densities (Omni):
 * - Crushed / medium-density limestone: 2,410 kg/m³
 * - Solid limestone: 2,711 kg/m³
 *
 * Omni sample: 10×3 m × 10 cm, 10% waste, 2,410 kg/m³ → 3.3 m³ → 7,953 kg.
 * Prompt default waste: 5%. Cost: PKR/t or PKR/m³ (denomination only).
 */

import type { LimestoneResult } from './types';

export const SOURCE_NOTE =
  'Omni limestone: V=L×W×d; V_needed=V×(1+w%); mass=V_needed×ρ. Crushed 2410 kg/m³.';

export const DISCLAIMER =
  'Educational estimate. Actual bulk density and supplier pricing vary with rock size and moisture.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateLimestone(input: {
  densityKgM3: number;
  lengthM: number;
  widthM: number;
  depthCm: number;
  wastePercent: number;
  pricePerTonne: number | null;
  pricePerM3: number | null;
}): LimestoneResult {
  if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive');
  if (!(input.lengthM > 0) || !(input.widthM > 0)) {
    throw new Error('Length and width must be positive');
  }
  if (!(input.depthCm > 0)) throw new Error('Depth must be positive');
  if (!(input.wastePercent >= 0)) {
    throw new Error('Waste percent cannot be negative');
  }

  const areaM2 = input.lengthM * input.widthM;
  const baseVolumeM3 = areaM2 * (input.depthCm / 100);
  const volumeNeededM3 = baseVolumeM3 * (1 + input.wastePercent / 100);
  const weightKg = volumeNeededM3 * input.densityKgM3;
  const weightT = weightKg / 1000;

  let totalCostPkr: number | null = null;
  let costBasis: 'tonne' | 'm3' | null = null;
  if (input.pricePerTonne !== null && input.pricePerTonne >= 0) {
    totalCostPkr = round(weightT * input.pricePerTonne, 2);
    costBasis = 'tonne';
  } else if (input.pricePerM3 !== null && input.pricePerM3 >= 0) {
    totalCostPkr = round(volumeNeededM3 * input.pricePerM3, 2);
    costBasis = 'm3';
  }

  return {
    densityKgM3: round(input.densityKgM3, 4),
    areaM2: round(areaM2, 6),
    baseVolumeM3: round(baseVolumeM3, 6),
    wastePercent: round(input.wastePercent, 4),
    volumeNeededM3: round(volumeNeededM3, 6),
    weightKg: round(weightKg, 4),
    weightT: round(weightT, 6),
    totalCostPkr,
    costBasis,
    interpretation: `${round(volumeNeededM3, 3)} m³ · ${round(weightT, 3)} t (${round(input.densityKgM3, 0)} kg/m³)${
      totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
