/**
 * Pure pool-salt engine — no React / Mongo / HTTP.
 * Dilute-water approximation: ppm ≈ mg/L.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type {
  BagPreset,
  ConcentrationUnit,
  LengthUnit,
  PoolSaltResult,
  PoolShape,
  VolumeUnit,
} from './types';
import {
  BAG_PRESET_KG,
  LB_PER_KG,
  L_PER_FT3,
  L_PER_IMP_GAL,
  L_PER_M3,
  L_PER_US_GAL,
} from './types';

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function roundMoney(n: number): number {
  return roundN(n, 2);
}

export function convertVolumeToLiters(
  value: number,
  unit: VolumeUnit
): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'L':
      return value;
    case 'm3':
      return value * L_PER_M3;
    case 'gal-us':
      return value * L_PER_US_GAL;
    case 'gal-imp':
      return value * L_PER_IMP_GAL;
    case 'ft3':
      return value * L_PER_FT3;
    default:
      return NaN;
  }
}

export function convertLitersToVolumeUnit(
  liters: number,
  unit: VolumeUnit
): number {
  if (!Number.isFinite(liters)) return NaN;
  switch (unit) {
    case 'L':
      return liters;
    case 'm3':
      return liters / L_PER_M3;
    case 'gal-us':
      return liters / L_PER_US_GAL;
    case 'gal-imp':
      return liters / L_PER_IMP_GAL;
    case 'ft3':
      return liters / L_PER_FT3;
    default:
      return NaN;
  }
}

/**
 * Convert concentration to ppm under dilute-water approximation.
 * % and ppt treated as mass fraction of water ≈ mass/volume for dilute solutions.
 */
export function convertConcentrationToPpm(
  value: number,
  unit: ConcentrationUnit
): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'ppm':
    case 'mgL':
      return value;
    case 'gL':
    case 'kgm3':
      return value * 1000;
    case 'ppt':
      return value * 1000;
    case 'percent':
      return value * 10000;
    default:
      return NaN;
  }
}

export function convertPpmToUnit(
  ppm: number,
  unit: ConcentrationUnit
): number {
  if (!Number.isFinite(ppm)) return NaN;
  switch (unit) {
    case 'ppm':
    case 'mgL':
      return ppm;
    case 'gL':
    case 'kgm3':
      return ppm / 1000;
    case 'ppt':
      return ppm / 1000;
    case 'percent':
      return ppm / 10000;
    default:
      return NaN;
  }
}

export function calculateSaltNeededKg(
  volumeLiters: number,
  currentPpm: number,
  targetPpm: number
): number {
  if (
    !Number.isFinite(volumeLiters) ||
    !Number.isFinite(currentPpm) ||
    !Number.isFinite(targetPpm) ||
    volumeLiters <= 0
  ) {
    return NaN;
  }
  if (targetPpm <= currentPpm) return 0;
  return (volumeLiters * (targetPpm - currentPpm)) / 1_000_000;
}

export function applySaltPurity(
  pureSaltKg: number,
  purityPercent: number
): number {
  if (
    !Number.isFinite(pureSaltKg) ||
    !Number.isFinite(purityPercent) ||
    purityPercent <= 0 ||
    purityPercent > 100
  ) {
    return NaN;
  }
  return pureSaltKg / (purityPercent / 100);
}

export function kgToLb(kg: number): number {
  if (!Number.isFinite(kg)) return NaN;
  return kg * LB_PER_KG;
}

export function calculateExactBags(
  saltKg: number,
  bagWeightKg: number
): number {
  if (
    !Number.isFinite(saltKg) ||
    !Number.isFinite(bagWeightKg) ||
    bagWeightKg <= 0
  ) {
    return NaN;
  }
  return saltKg / bagWeightKg;
}

export function calculateWholeBagsToPurchase(
  saltKg: number,
  bagWeightKg: number
): number {
  const exact = calculateExactBags(saltKg, bagWeightKg);
  if (!Number.isFinite(exact)) return NaN;
  if (exact <= 0) return 0;
  return Math.ceil(exact);
}

export function resolveBagWeightKg(
  preset: BagPreset,
  customKg: number
): number {
  if (preset === 'custom') return customKg;
  return BAG_PRESET_KG[preset];
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value)) return NaN;
  return unit === 'm' ? value : value * 0.3048;
}

export function calculateRectangularVolumeLiters(
  length: number,
  width: number,
  depth: number,
  unit: LengthUnit
): number {
  const L = lengthToMeters(length, unit);
  const W = lengthToMeters(width, unit);
  const D = lengthToMeters(depth, unit);
  if (![L, W, D].every((n) => Number.isFinite(n) && n > 0)) return NaN;
  return L * W * D * L_PER_M3;
}

export function calculateCircularVolumeLiters(
  diameter: number,
  depth: number,
  unit: LengthUnit
): number {
  const diam = lengthToMeters(diameter, unit);
  const D = lengthToMeters(depth, unit);
  if (![diam, D].every((n) => Number.isFinite(n) && n > 0)) return NaN;
  const r = diam / 2;
  return Math.PI * r * r * D * L_PER_M3;
}

export function calculateOvalVolumeLiters(
  length: number,
  width: number,
  depth: number,
  unit: LengthUnit
): number {
  const L = lengthToMeters(length, unit);
  const W = lengthToMeters(width, unit);
  const D = lengthToMeters(depth, unit);
  if (![L, W, D].every((n) => Number.isFinite(n) && n > 0)) return NaN;
  return Math.PI * (L / 2) * (W / 2) * D * L_PER_M3;
}

export function calculatePoolVolumeLiters(
  shape: PoolShape,
  opts: {
    length: number;
    width: number;
    depth: number;
    diameter: number;
    unit: LengthUnit;
  }
): number {
  switch (shape) {
    case 'rectangular':
      return calculateRectangularVolumeLiters(
        opts.length,
        opts.width,
        opts.depth,
        opts.unit
      );
    case 'circular':
      return calculateCircularVolumeLiters(
        opts.diameter,
        opts.depth,
        opts.unit
      );
    case 'oval':
      return calculateOvalVolumeLiters(
        opts.length,
        opts.width,
        opts.depth,
        opts.unit
      );
    default:
      return NaN;
  }
}

/**
 * Ideal mixing dilution. Replacement water with concentration Rw.
 * Fraction = (C - T) / (C - Rw) when C > T and C > Rw and T >= Rw.
 */
export function calculateReplacementFraction(
  currentPpm: number,
  targetPpm: number,
  replacementWaterPpm: number
): number {
  if (
    !Number.isFinite(currentPpm) ||
    !Number.isFinite(targetPpm) ||
    !Number.isFinite(replacementWaterPpm)
  ) {
    return NaN;
  }
  if (currentPpm <= targetPpm) return 0;
  if (currentPpm <= replacementWaterPpm) return NaN;
  if (targetPpm < replacementWaterPpm) return NaN;
  return (currentPpm - targetPpm) / (currentPpm - replacementWaterPpm);
}

export function projectPpmAfterSaltAdd(
  volumeLiters: number,
  currentPpm: number,
  addSaltKg: number
): number {
  if (
    !Number.isFinite(volumeLiters) ||
    !Number.isFinite(currentPpm) ||
    !Number.isFinite(addSaltKg) ||
    volumeLiters <= 0 ||
    addSaltKg < 0
  ) {
    return NaN;
  }
  return currentPpm + (addSaltKg * 1_000_000) / volumeLiters;
}

export function calculatePoolSalt(input: {
  volumeLiters: number;
  currentPpm: number;
  targetPpm: number;
  bagWeightKg: number;
  purityPercent: number;
  inventoryBags: number;
  pricePerBag: number | null;
  currency: PoolSaltResult['currency'];
  replacementWaterPpm: number;
  computeDilution: boolean;
  helperVolumeLiters: number | null;
  addSaltKg: number | null;
}): PoolSaltResult {
  const warnings = [
    'Estimates use a dilute-water approximation (ppm ≈ mg/L) and assume even mixing.',
    'Follow your chlorinator manufacturer’s operating range over any generic target.',
    'Do not automatically dump every purchased bag into the pool—add gradually and retest.',
  ];
  const formulaSteps: string[] = [];
  const deltaPpm = input.targetPpm - input.currentPpm;
  let status: 'add' | 'ok' | 'high' = 'add';
  if (deltaPpm === 0) status = 'ok';
  else if (deltaPpm < 0) status = 'high';

  const pureSaltKg =
    status === 'add'
      ? calculateSaltNeededKg(
          input.volumeLiters,
          input.currentPpm,
          input.targetPpm
        )
      : 0;
  const productSaltKg = applySaltPurity(pureSaltKg, input.purityPercent);
  const saltGrams = productSaltKg * 1000;
  const saltPounds = kgToLb(productSaltKg);
  const exactBags = calculateExactBags(productSaltKg, input.bagWeightKg);
  const wholeBags = calculateWholeBagsToPurchase(
    productSaltKg,
    input.bagWeightKg
  );
  const additionalBagsToBuy = Math.max(
    0,
    wholeBags - Math.max(0, input.inventoryBags)
  );

  let purchaseCost: number | null = null;
  let proratedCost: number | null = null;
  if (input.pricePerBag != null && Number.isFinite(input.pricePerBag)) {
    purchaseCost = roundMoney(additionalBagsToBuy * input.pricePerBag);
    proratedCost = roundMoney(exactBags * input.pricePerBag);
  }

  let replacementFraction: number | null = null;
  let replacementLiters: number | null = null;
  if (status === 'high' && input.computeDilution) {
    const frac = calculateReplacementFraction(
      input.currentPpm,
      input.targetPpm,
      input.replacementWaterPpm
    );
    if (Number.isFinite(frac) && frac >= 0) {
      replacementFraction = frac;
      replacementLiters = frac * input.volumeLiters;
      formulaSteps.push(
        `Replacement fraction = (${input.currentPpm} − ${input.targetPpm}) / (${input.currentPpm} − ${input.replacementWaterPpm}) = ${roundN(frac, 6)}`
      );
    } else {
      warnings.push(
        'Target salinity is not reachable by dilution with the stated replacement-water concentration.'
      );
    }
  }

  if (status === 'add') {
    formulaSteps.push(
      `Salt (kg) = V(L) × (target − current) / 1,000,000 = ${roundN(input.volumeLiters, 4)} × (${input.targetPpm} − ${input.currentPpm}) / 1e6 = ${roundN(pureSaltKg, 6)} kg`
    );
    if (input.purityPercent !== 100) {
      formulaSteps.push(
        `Product mass = pure / purity = ${roundN(pureSaltKg, 6)} / ${input.purityPercent / 100} = ${roundN(productSaltKg, 6)} kg`
      );
    }
  } else if (status === 'high') {
    formulaSteps.push(
      'Current ppm exceeds target — do not add salt. Consider partial water replacement under ideal mixing assumptions.'
    );
  } else {
    formulaSteps.push('Current ppm already equals target — no salt needed.');
  }

  const projectedPpmAfterAdd =
    input.addSaltKg != null && Number.isFinite(input.addSaltKg)
      ? projectPpmAfterSaltAdd(
          input.volumeLiters,
          input.currentPpm,
          input.addSaltKg
        )
      : status === 'add'
        ? projectPpmAfterSaltAdd(
            input.volumeLiters,
            input.currentPpm,
            productSaltKg
          )
        : null;

  const chartBags = (
    ['10kg', '20kg', '25kg', '40lb', '50lb'] as const
  ).map((key) => ({
    label: key,
    value: roundN(
      calculateExactBags(productSaltKg, BAG_PRESET_KG[key]),
      4
    ),
  }));

  const explanation =
    status === 'high'
      ? `Current salt concentration exceeds the desired level. Do not add salt.${
          replacementFraction != null
            ? ` Estimated replacement ≈ ${roundN(replacementFraction * 100, 1)}% of pool volume.`
            : ''
        }`
      : status === 'ok'
        ? 'Current salt concentration already matches the desired level. No salt addition needed.'
        : `Add about ${roundN(productSaltKg, 2)} kg (${roundN(saltPounds, 2)} lb) of pool salt to raise salinity by ${roundN(deltaPpm, 1)} ppm.`;

  return {
    currency: input.currency,
    breakdown: {
      volumeLiters: roundN(input.volumeLiters, 6),
      currentPpm: roundN(input.currentPpm, 6),
      targetPpm: roundN(input.targetPpm, 6),
      deltaPpm: roundN(deltaPpm, 6),
      pureSaltKg: roundN(pureSaltKg, 6),
      productSaltKg: roundN(productSaltKg, 6),
      saltGrams: roundN(saltGrams, 4),
      saltPounds: roundN(saltPounds, 6),
      bagWeightKg: roundN(input.bagWeightKg, 6),
      exactBags: roundN(exactBags, 6),
      wholeBagsToPurchase: wholeBags,
      inventoryBags: input.inventoryBags,
      additionalBagsToBuy,
      purchaseCost,
      proratedCost,
      status,
      replacementFraction:
        replacementFraction != null ? roundN(replacementFraction, 6) : null,
      replacementLiters:
        replacementLiters != null ? roundN(replacementLiters, 4) : null,
      helperVolumeLiters: input.helperVolumeLiters,
      projectedPpmAfterAdd:
        projectedPpmAfterAdd != null
          ? roundN(projectedPpmAfterAdd, 4)
          : null,
      chartConc: [
        { label: 'Current', value: roundN(input.currentPpm, 2) },
        { label: 'Desired', value: roundN(input.targetPpm, 2) },
      ],
      chartSalt: [
        { label: 'Salt needed (kg)', value: roundN(productSaltKg, 4) },
      ],
      chartBags,
    },
    explanation,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: PoolSaltResult,
  pageUrl: string
): string {
  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const lines = [
    'Pool Salt Calculator | Omega Calculators',
    '',
    result.explanation,
    `Volume: ${b.volumeLiters} L`,
    `Current: ${b.currentPpm} ppm · Target: ${b.targetPpm} ppm · Δ ${b.deltaPpm} ppm`,
  ];
  if (b.status === 'add') {
    lines.push(
      `Salt required: ${b.productSaltKg} kg · ${b.saltPounds} lb`,
      `Bags (${b.bagWeightKg} kg): exact ${b.exactBags} · buy ${b.wholeBagsToPurchase}`
    );
    if (b.purchaseCost != null) {
      lines.push(`Purchase cost (whole bags): ${money(b.purchaseCost)}`);
    }
  }
  if (b.replacementFraction != null) {
    lines.push(
      `Replacement ≈ ${roundN(b.replacementFraction * 100, 2)}% · ${b.replacementLiters} L`
    );
  }
  lines.push('', pageUrl);
  return lines.join('\n');
}
