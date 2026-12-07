/**
 * Cement / concrete / mortar batching (Omni Cement Calculator).
 * dry = wet × dryRatio (default 1.54)
 * total = dry × (1 + waste%/100)
 * split total by mix parts; cement kg = V_c × ρ (default 1440)
 * bags = ceil(cementKg / bagSize)
 * water kg = cementKg × (W/C) — W/C is user-editable (default 0.5); Omni shows water
 * but does not publish the coefficient in the article.
 * Sample: wet 0.008, ratio 1.54, 1:5:10 → V_c=0.00077 m³
 */

import type { CementResult, ConcreteMixId, MixKind, MortarMixId } from './types';

export const SOURCE_NOTE =
  'Omni cement: dry=wet×1.54; parts split of total dry(+waste); ρ_cement=1440 kg/m³. W/C editable.';

export const DISCLAIMER =
  'Educational batching estimate. Design mixes and W/C must follow project specs.';

export const CONCRETE_MIXES: Record<
  ConcreteMixId,
  { cement: number; sand: number; gravel: number; label: string }
> = {
  '1:5:10': {
    cement: 1,
    sand: 5,
    gravel: 10,
    label: '1:5:10 (5.0 MPa or 725 psi)',
  },
  '1:4:8': {
    cement: 1,
    sand: 4,
    gravel: 8,
    label: '1:4:8 (7.5 MPa or 1085 psi)',
  },
  '1:3:6': {
    cement: 1,
    sand: 3,
    gravel: 6,
    label: '1:3:6 (10.0 MPa or 1450 psi)',
  },
  '1:2:4': {
    cement: 1,
    sand: 2,
    gravel: 4,
    label: '1:2:4 (15.0 MPa or 2175 psi)',
  },
  '1:1.5:3': {
    cement: 1,
    sand: 1.5,
    gravel: 3,
    label: '1:1.5:3 (20.0 MPa or 2900 psi)',
  },
  '1:1:2': {
    cement: 1,
    sand: 1,
    gravel: 2,
    label: '1:1:2 (25.0 MPa or 3625 psi)',
  },
};

export const MORTAR_MIXES: Record<
  MortarMixId,
  { cement: number; sand: number; label: string }
> = {
  '1:3': { cement: 1, sand: 3, label: '1:3 mortar' },
  '1:4': { cement: 1, sand: 4, label: '1:4 mortar' },
  '1:5': { cement: 1, sand: 5, label: '1:5 mortar' },
  '1:6': { cement: 1, sand: 6, label: '1:6 mortar' },
};

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateCement(input: {
  mixKind: MixKind;
  wetVolumeM3: number;
  dryRatio: number;
  wastePct: number;
  concreteMixId: ConcreteMixId;
  mortarMixId: MortarMixId;
  cementDensityKgM3: number;
  bagSizeKg: number;
  waterCementRatio: number;
  pricePerBagPkr?: number;
  priceSandPkrM3?: number;
  priceGravelPkrM3?: number;
}): CementResult {
  if (!(input.wetVolumeM3 > 0)) throw new Error('Wet volume must be positive.');
  if (!(input.dryRatio > 0)) throw new Error('Dry/wet ratio must be positive.');
  if (input.wastePct < 0) throw new Error('Waste percent must be non-negative.');
  if (!(input.cementDensityKgM3 > 0)) {
    throw new Error('Cement density must be positive.');
  }
  if (!(input.bagSizeKg > 0)) throw new Error('Bag size must be positive.');
  if (!(input.waterCementRatio > 0)) {
    throw new Error('Water-cement ratio must be positive.');
  }

  const dryVolumeM3 = input.wetVolumeM3 * input.dryRatio;
  const totalVolumeM3 = dryVolumeM3 * (1 + input.wastePct / 100);

  let cementParts = 1;
  let sandParts = 0;
  let gravelParts = 0;
  let mixLabel = 'cement + water';

  if (input.mixKind === 'concrete') {
    const m = CONCRETE_MIXES[input.concreteMixId];
    cementParts = m.cement;
    sandParts = m.sand;
    gravelParts = m.gravel;
    mixLabel = m.label;
  } else if (input.mixKind === 'mortar') {
    const m = MORTAR_MIXES[input.mortarMixId];
    cementParts = m.cement;
    sandParts = m.sand;
    mixLabel = m.label;
  }

  const totalParts = cementParts + sandParts + gravelParts;
  const cementVolumeM3 = totalVolumeM3 * (cementParts / totalParts);
  const sandVolumeM3 =
    sandParts > 0 ? totalVolumeM3 * (sandParts / totalParts) : null;
  const gravelVolumeM3 =
    gravelParts > 0 ? totalVolumeM3 * (gravelParts / totalParts) : null;

  const cementWeightKg = cementVolumeM3 * input.cementDensityKgM3;
  const bagsNeeded = Math.ceil(cementWeightKg / input.bagSizeKg - 1e-12);
  const waterWeightKg = cementWeightKg * input.waterCementRatio;
  const waterVolumeL = waterWeightKg; // 1 kg water ≈ 1 L

  const cementCostPkr =
    input.pricePerBagPkr !== undefined && input.pricePerBagPkr >= 0
      ? round(bagsNeeded * input.pricePerBagPkr, 2)
      : null;
  const sandCostPkr =
    sandVolumeM3 !== null &&
    input.priceSandPkrM3 !== undefined &&
    input.priceSandPkrM3 >= 0
      ? round(sandVolumeM3 * input.priceSandPkrM3, 2)
      : null;
  const gravelCostPkr =
    gravelVolumeM3 !== null &&
    input.priceGravelPkrM3 !== undefined &&
    input.priceGravelPkrM3 >= 0
      ? round(gravelVolumeM3 * input.priceGravelPkrM3, 2)
      : null;

  const costParts = [cementCostPkr, sandCostPkr, gravelCostPkr].filter(
    (c): c is number => c !== null,
  );
  const totalCostPkr =
    costParts.length > 0
      ? round(costParts.reduce((a, b) => a + b, 0), 2)
      : null;
  const costPerM3Pkr =
    totalCostPkr !== null && input.wetVolumeM3 > 0
      ? round(totalCostPkr / input.wetVolumeM3, 2)
      : null;

  return {
    dryVolumeM3: round(dryVolumeM3, 6),
    totalVolumeM3: round(totalVolumeM3, 6),
    cementVolumeM3: round(cementVolumeM3, 6),
    cementWeightKg: round(cementWeightKg, 4),
    bagsNeeded,
    sandVolumeM3: sandVolumeM3 === null ? null : round(sandVolumeM3, 6),
    gravelVolumeM3: gravelVolumeM3 === null ? null : round(gravelVolumeM3, 6),
    waterWeightKg: round(waterWeightKg, 4),
    waterVolumeL: round(waterVolumeL, 4),
    cementCostPkr,
    sandCostPkr,
    gravelCostPkr,
    totalCostPkr,
    costPerM3Pkr,
    mixLabel,
    interpretation: `${mixLabel}: ${round(cementWeightKg, 2)} kg cement · ${bagsNeeded} bags · total dry ${round(totalVolumeM3, 4)} m³.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
