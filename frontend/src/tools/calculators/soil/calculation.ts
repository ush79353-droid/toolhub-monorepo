import type { SoilInput, SoilResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/**
 * Omni Soil:
 * area = L×W
 * volume = area × depth(m)
 * density = weight / volume  → weight(t) = density(kg/m³)×volume / 1000
 * total_cost = volume×price_per_volume OR weight×price_per_mass (one basis)
 */
export function calculateSoil(input: SoilInput): SoilResult {
  const length = parseNum(input.lengthM);
  const width = parseNum(input.widthM);
  const depthCm = parseNum(input.depthCm);
  const density = parseNum(input.densityKgPerM3);

  if (length === null || length <= 0) throw new Error('Length must be positive.');
  if (width === null || width <= 0) throw new Error('Width must be positive.');
  if (depthCm === null || depthCm <= 0) throw new Error('Depth must be positive.');
  if (density === null || density <= 0) {
    throw new Error('Density must be positive.');
  }

  const areaM2 = Math.round(length * width * 1e6) / 1e6;
  const volumeM3 = Math.round(areaM2 * (depthCm / 100) * 1e6) / 1e6;
  const weightTonnes =
    Math.round(((density * volumeM3) / 1000) * 1e6) / 1e6;

  let totalCostPkr: number | null = null;
  if (input.priceMode === 'volume') {
    const p = parseNum(input.pricePerM3Pkr);
    if (p !== null && p >= 0) {
      totalCostPkr = Math.round(volumeM3 * p * 100) / 100;
    }
  } else {
    const p = parseNum(input.pricePerTonnePkr);
    if (p !== null && p >= 0) {
      totalCostPkr = Math.round(weightTonnes * p * 100) / 100;
    }
  }

  return {
    areaM2,
    volumeM3,
    weightTonnes,
    totalCostPkr,
    interpretation: `${volumeM3} m³ (${weightTonnes} t at ${density} kg/m³)${
      totalCostPkr != null ? `; total PKR ${totalCostPkr}` : ''
    }.`,
    sourceNote:
      'Omni Soil: volume=area×depth; mass from density; cost uses either PKR/m³ or PKR/t (not both).',
    disclaimer: 'Planning estimate — confirm bulk density and delivered pricing.',
  };
}
