/**
 * Asphalt volume / weight / cost (Omni Asphalt Calculator).
 * area = L × W (or solve one missing side from area)
 * volume = area × (thickness_cm / 100)
 * weight_t = volume × density / 1000
 * cost = weight_t × PKR/t
 * Default density 2,400 kg/m³ (Omni conservative default).
 * Sample: 7×6 m × 5 cm @ 2,300 kg/m³ → 4.83 t.
 */

import {
  DEFAULT_ASPHALT_DENSITY_KG_M3,
  type AsphaltResult,
} from './types';

export const SOURCE_NOTE =
  'Omni asphalt: V=A×t; mass=V×ρ; default ρ=2400 kg/m³. Sample 7×6×5 cm @2300 → 4.83 t.';

export const DISCLAIMER =
  'Educational paving estimate. Density and price vary by mix and market.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateAsphalt(input: {
  lengthM?: number;
  widthM?: number;
  areaM2?: number;
  thicknessCm: number;
  densityKgM3: number;
  costPerTonnePkr?: number;
}): AsphaltResult {
  if (!(input.thicknessCm > 0)) throw new Error('Thickness must be positive.');
  if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive.');

  let lengthM = input.lengthM;
  let widthM = input.widthM;
  let areaM2 = input.areaM2;

  const hasL = lengthM !== undefined;
  const hasW = widthM !== undefined;
  const hasA = areaM2 !== undefined;

  if (hasL && !(lengthM! > 0)) throw new Error('Length must be positive.');
  if (hasW && !(widthM! > 0)) throw new Error('Width must be positive.');
  if (hasA && !(areaM2! > 0)) throw new Error('Area must be positive.');

  if (hasL && hasW) {
    const product = lengthM! * widthM!;
    if (hasA && Math.abs(areaM2! - product) > 1e-6 * Math.max(1, product)) {
      throw new Error('Area does not match length × width.');
    }
    areaM2 = product;
  } else if (hasA && hasL && !hasW) {
    widthM = areaM2! / lengthM!;
  } else if (hasA && hasW && !hasL) {
    lengthM = areaM2! / widthM!;
  } else if (hasA && !hasL && !hasW) {
    // area-only OK
  } else {
    throw new Error(
      'Provide length and width, or area (optionally with one side).',
    );
  }

  const volumeM3 = areaM2! * (input.thicknessCm / 100);
  const weightT = (volumeM3 * input.densityKgM3) / 1000;
  const costPerTonnePkr =
    input.costPerTonnePkr !== undefined && input.costPerTonnePkr >= 0
      ? input.costPerTonnePkr
      : null;
  const totalCostPkr =
    costPerTonnePkr === null ? null : round(weightT * costPerTonnePkr, 2);

  return {
    lengthM: lengthM === undefined ? null : round(lengthM, 6),
    widthM: widthM === undefined ? null : round(widthM, 6),
    areaM2: round(areaM2!, 6),
    thicknessCm: round(input.thicknessCm, 6),
    volumeM3: round(volumeM3, 6),
    densityKgM3: round(input.densityKgM3, 4),
    weightT: round(weightT, 6),
    costPerTonnePkr,
    totalCostPkr,
    interpretation: `${round(volumeM3, 3)} m³ · ${round(weightT, 3)} t${
      totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export { DEFAULT_ASPHALT_DENSITY_KG_M3 };
