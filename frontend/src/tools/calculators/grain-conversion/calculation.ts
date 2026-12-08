/**
 * Omni Grain Conversion.
 * Bushels = Amount_kg / Grain_kg_per_bushel
 * PriceTotal = Bushels × PricePerBushel (optional)
 * Commodity kg/bu from Omni Commodities dataset.
 * https://www.omnicalculator.com/biology/grain-conversion
 */

import { commodityById } from './commodities';
import type {
  GrainConversionLegResult,
  GrainConversionResult,
  GrainMassUnit,
} from './types';

export const LB_TO_KG = 0.45359237;

export const SOURCE_NOTE =
  'Omni: bushels = mass_kg ÷ commodity kg/bu; optional total = bushels × price/bu.';

export const DISCLAIMER =
  'Standard bushel weights are reference values — moisture and grade change commercial settlement.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function toKg(amount: number, unit: GrainMassUnit): number {
  if (unit === 'kg') return amount;
  if (unit === 't') return amount * 1000;
  if (unit === 'lb') return amount * LB_TO_KG;
  throw new Error('Unsupported mass unit.');
}

function leg(
  commodityId: string,
  amount: number,
  unit: GrainMassUnit,
  pricePerBushel: number | null,
): GrainConversionLegResult {
  const c = commodityById(commodityId);
  if (!c) throw new Error('Select a valid agricultural commodity.');
  if (!(amount > 0) || !Number.isFinite(amount)) {
    throw new Error('Amount must be a positive mass.');
  }
  if (!(c.kgPerBu > 0)) throw new Error('Invalid commodity bushel weight.');
  const amountKg = toKg(amount, unit);
  const bushels = amountKg / c.kgPerBu;
  let priceTotal: number | null = null;
  if (pricePerBushel != null) {
    if (!(pricePerBushel >= 0) || !Number.isFinite(pricePerBushel)) {
      throw new Error('Price per bushel must be a non-negative number.');
    }
    priceTotal = bushels * pricePerBushel;
  }
  return {
    commodityName: c.name,
    kgPerBu: c.kgPerBu,
    amountKg: round(amountKg, 4),
    bushels: round(bushels, 4),
    priceTotal: priceTotal == null ? null : round(priceTotal, 2),
  };
}

export function calculateGrainConversion(input: {
  commodityId: string;
  amount: number;
  amountUnit: GrainMassUnit;
  pricePerBushel?: number | null;
  second?: {
    commodityId: string;
    amount: number;
    amountUnit: GrainMassUnit;
    pricePerBushel?: number | null;
  } | null;
}): GrainConversionResult {
  const primary = leg(
    input.commodityId,
    input.amount,
    input.amountUnit,
    input.pricePerBushel ?? null,
  );
  const secondary = input.second
    ? leg(
        input.second.commodityId,
        input.second.amount,
        input.second.amountUnit,
        input.second.pricePerBushel ?? null,
      )
    : null;

  let interpretation = `${primary.commodityName}: ${primary.bushels} bu (${primary.kgPerBu} kg/bu).`;
  if (primary.priceTotal != null) {
    interpretation += ` Total ≈ ${primary.priceTotal}.`;
  }
  if (secondary) {
    interpretation += ` Compare ${secondary.commodityName}: ${secondary.bushels} bu.`;
  }

  return {
    primary,
    secondary,
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
