/**
 * Road base gravel (Omni).
 * area = L×W; volume = area×depth_m; tonnes = V×ρ/1000
 * compressed = tonnes×(1+c%/100)
 * Cost: per-ton × compressed tonnes OR per-m³ × volume (mutually exclusive).
 * Default ρ = 1430 kg/m³. Source: https://www.omnicalculator.com/construction/road-base
 */

import type { RoadBasePriceBasis, RoadBaseResult } from './types';

export const DEFAULT_DENSITY_KG_M3 = 1430;

export const SOURCE_NOTE =
  'Omni road base: V=L×W×d; tonnes=Vρ/1000; +compression%; cost by ton or m³.';

export const DISCLAIMER =
  'Educational gravel estimate. Verify compaction and supplier density.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRoadBase(input: {
  lengthM: number;
  widthM: number;
  depthM: number;
  densityKgM3: number;
  compressionPct: number;
  priceBasis: RoadBasePriceBasis;
  pricePerTon?: number | null;
  pricePerM3?: number | null;
}): RoadBaseResult {
  const { lengthM, widthM, depthM, densityKgM3, compressionPct, priceBasis } =
    input;
  if (!(lengthM > 0) || !(widthM > 0) || !(depthM > 0)) {
    throw new Error('Length, width, and depth must be positive.');
  }
  if (!(densityKgM3 > 0)) throw new Error('Density must be positive.');
  if (compressionPct < 0) throw new Error('Compression % must be ≥ 0.');

  const areaM2 = lengthM * widthM;
  const volumeM3 = areaM2 * depthM;
  const estimatedTonnes = (volumeM3 * densityKgM3) / 1000;
  const compressedTonnes = estimatedTonnes * (1 + compressionPct / 100);

  let totalCostPkr: number | null = null;
  if (priceBasis === 'ton') {
    const p = input.pricePerTon ?? null;
    if (p !== null) {
      if (p < 0) throw new Error('Price per ton must be non-negative.');
      totalCostPkr = compressedTonnes * p;
    }
  } else {
    const p = input.pricePerM3 ?? null;
    if (p !== null) {
      if (p < 0) throw new Error('Price per m³ must be non-negative.');
      totalCostPkr = volumeM3 * p;
    }
  }

  return {
    areaM2: round(areaM2, 6),
    volumeM3: round(volumeM3, 6),
    densityKgM3: round(densityKgM3, 3),
    estimatedTonnes: round(estimatedTonnes, 6),
    compressionPct: round(compressionPct, 4),
    compressedTonnes: round(compressedTonnes, 6),
    priceBasis,
    totalCostPkr: totalCostPkr === null ? null : round(totalCostPkr, 2),
    interpretation: `${round(volumeM3, 3)} m³ → ${round(compressedTonnes, 3)} t with ${round(compressionPct, 1)}% compression.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
