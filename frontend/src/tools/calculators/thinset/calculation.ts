/**
 * Thinset volume/bags (Omni construction/thinset).
 * V = A × T; wet = ρ × V × (1+wastage); dry = wet × dry%; bags = ceil(dry / bagKg)
 * Default ρ = 2162 kg/m³, dry% = 50 (1:1 water:dry), wastage 10%, bag 20 kg.
 * Source: https://www.omnicalculator.com/construction/thinset
 */

import type { ThinsetResult } from './types';

export const DEFAULT_DENSITY_KG_M3 = 2162;
export const DEFAULT_DRY_PERCENT = 50;

export const SOURCE_NOTE =
  'Omni thinset: V=A×T; wet=ρ×V×(1+waste); dry=wet×dry%; bags=ceil(dry/bag). ρ default 2162 kg/m³.';

export const DISCLAIMER =
  'Educational estimate. Confirm manufacturer coverage and mix ratio on the bag.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateThinset(input: {
  areaM2: number;
  thicknessMm: number;
  densityKgM3?: number;
  dryMaterialPercent?: number;
  wastagePercent: number;
  weightPerBagKg: number;
  costPerBagPkr: number;
  trowelNote: string;
}): ThinsetResult {
  const {
    areaM2,
    thicknessMm,
    wastagePercent,
    weightPerBagKg,
    costPerBagPkr,
    trowelNote,
  } = input;
  if (!(areaM2 > 0)) throw new Error('Area must be positive.');
  if (!(thicknessMm > 0)) throw new Error('Thickness must be positive.');
  if (wastagePercent < 0) throw new Error('Wastage cannot be negative.');
  if (!(weightPerBagKg > 0)) throw new Error('Bag weight must be positive.');
  if (costPerBagPkr < 0) throw new Error('Cost cannot be negative.');

  const density = input.densityKgM3 ?? DEFAULT_DENSITY_KG_M3;
  const dryPct = input.dryMaterialPercent ?? DEFAULT_DRY_PERCENT;
  if (!(density > 0)) throw new Error('Density must be positive.');
  if (!(dryPct > 0) || dryPct > 100) {
    throw new Error('Dry material percent must be between 0 and 100.');
  }

  const thicknessM = thicknessMm / 1000;
  const volumeM3 = areaM2 * thicknessM;
  const wetWeightKg = density * volumeM3 * (1 + wastagePercent / 100);
  const dryWeightKg = wetWeightKg * (dryPct / 100);
  const bagsNeeded =
    Math.max(0, Math.ceil(dryWeightKg / weightPerBagKg - 1e-12)) + 0;
  const totalCostPkr = bagsNeeded * costPerBagPkr;

  return {
    areaM2: round(areaM2, 6),
    thicknessM: round(thicknessM, 9),
    volumeM3: round(volumeM3, 6),
    wetWeightKg: round(wetWeightKg, 4),
    dryWeightKg: round(dryWeightKg, 4),
    bagsNeeded,
    totalCostPkr: round(totalCostPkr, 2),
    densityKgM3: round(density, 4),
    dryMaterialPercent: round(dryPct, 4),
    wastagePercent: round(wastagePercent, 4),
    trowelNote,
    interpretation: `${round(volumeM3, 4)} m³ · ${bagsNeeded} bag(s) · ${round(totalCostPkr, 2)} PKR.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
