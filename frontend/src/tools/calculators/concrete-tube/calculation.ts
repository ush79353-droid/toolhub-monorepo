/**
 * Concrete tube / hollow cylinder estimator (Omni Concrete Estimator - Tube).
 * V = π h (Do² − Di²) / 4 × quantity
 * withWaste = V × (1 + waste%/100)
 * weight = ρ × withWaste; bags = ceil(weight / bag)
 * Cost: bag price × bags if set, else volume price × withWaste; plus tube×qty
 * Source: https://www.omnicalculator.com/construction/concrete-tube
 */

import type { ConcreteTubeResult } from './types';

export const SOURCE_NOTE =
  'Omni concrete tube: V=πh(Do²−Di²)/4; bags from ρ×V(1+waste).';

export const DISCLAIMER =
  'Educational hollow-tube concrete estimate. Not a structural design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateConcreteTube(input: {
  outerDiameterM: number;
  innerDiameterM: number;
  heightM: number;
  quantity: number;
  densityKgM3: number;
  bagSizeKg: number;
  wastePct: number;
  pricePerBagPkr?: number;
  pricePerM3Pkr?: number;
  pricePerTubePkr?: number;
}): ConcreteTubeResult {
  if (!(input.outerDiameterM > 0) || !(input.heightM > 0)) {
    throw new Error('Outer diameter and height must be positive.');
  }
  if (!(input.innerDiameterM >= 0)) {
    throw new Error('Inner diameter must be non-negative.');
  }
  if (!(input.innerDiameterM < input.outerDiameterM)) {
    throw new Error('Inner diameter must be smaller than outer diameter.');
  }
  if (!(input.quantity > 0) || !Number.isInteger(input.quantity)) {
    throw new Error('Quantity must be a positive whole number.');
  }
  if (!(input.densityKgM3 > 0) || !(input.bagSizeKg > 0)) {
    throw new Error('Density and bag size must be positive.');
  }
  if (input.wastePct < 0) throw new Error('Waste must be non-negative.');

  const one =
    (Math.PI *
      input.heightM *
      (input.outerDiameterM ** 2 - input.innerDiameterM ** 2)) /
    4;
  const volumeM3 = one * input.quantity;
  const volumeWithWasteM3 = volumeM3 * (1 + input.wastePct / 100);
  const weightKg = volumeWithWasteM3 * input.densityKgM3;
  const bagsNeeded = Math.ceil(weightKg / input.bagSizeKg - 1e-12);

  let materialCost: number | null = null;
  if (input.pricePerBagPkr !== undefined) {
    materialCost = bagsNeeded * input.pricePerBagPkr;
  } else if (input.pricePerM3Pkr !== undefined) {
    materialCost = volumeWithWasteM3 * input.pricePerM3Pkr;
  }
  const tubeCost =
    input.pricePerTubePkr !== undefined
      ? input.quantity * input.pricePerTubePkr
      : null;
  let totalCostPkr: number | null = null;
  if (materialCost !== null || tubeCost !== null) {
    totalCostPkr = round((materialCost ?? 0) + (tubeCost ?? 0), 2);
  }

  return {
    volumeM3: round(volumeM3, 6),
    volumeWithWasteM3: round(volumeWithWasteM3, 6),
    weightKg: round(weightKg, 4),
    bagsNeeded,
    totalCostPkr,
    interpretation: `${round(volumeM3, 4)} m³ · ${bagsNeeded} bags @${input.wastePct}% waste.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
