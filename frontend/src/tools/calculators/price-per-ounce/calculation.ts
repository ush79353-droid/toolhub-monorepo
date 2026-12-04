/**
 * Pure price-per-ounce engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX). Weight oz only (not fl oz).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  ProductOptionFields,
  ProductOptionResult,
  PricePerOunceResult,
  WeightUnit,
} from './types';
import {
  DISCLAIMER,
  MODEL_NOTE,
  OZ_PER_GRAM,
  OZ_PER_KG,
  OZ_PER_LB,
  OZ_PER_MG,
} from './types';

const TIE_TOL = 1e-12;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function convertWeightToOunces(
  weight: number,
  unit: WeightUnit
): number {
  if (!Number.isFinite(weight) || weight < 0) return NaN;
  switch (unit) {
    case 'oz':
      return weight;
    case 'lb':
      return weight * OZ_PER_LB;
    case 'g':
      return weight * OZ_PER_GRAM;
    case 'kg':
      return weight * OZ_PER_KG;
    case 'mg':
      return weight * OZ_PER_MG;
    default:
      return NaN;
  }
}

export function convertOuncesToUnit(
  ounces: number,
  unit: WeightUnit
): number {
  if (!Number.isFinite(ounces) || ounces < 0) return NaN;
  switch (unit) {
    case 'oz':
      return ounces;
    case 'lb':
      return ounces / OZ_PER_LB;
    case 'g':
      return ounces / OZ_PER_GRAM;
    case 'kg':
      return ounces / OZ_PER_KG;
    case 'mg':
      return ounces / OZ_PER_MG;
    default:
      return NaN;
  }
}

export function calculatePricePerOunce(
  cost: number,
  weight: number,
  unit: WeightUnit
): number {
  const oz = convertWeightToOunces(weight, unit);
  if (!Number.isFinite(cost) || !Number.isFinite(oz) || oz <= 0 || cost < 0) {
    return NaN;
  }
  return cost / oz;
}

export function calculatePricePerUnitWeight(
  cost: number,
  weight: number
): number {
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(weight) ||
    weight <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / weight;
}

export function calculateOption(
  weight: number,
  weightUnit: WeightUnit,
  cost: number,
  currency: SupportedCurrency
): ProductOptionResult | null {
  const weightInOunces = convertWeightToOunces(weight, weightUnit);
  const pricePerOunce = calculatePricePerOunce(cost, weight, weightUnit);
  const pricePerUnitWeight = calculatePricePerUnitWeight(cost, weight);
  if (
    !Number.isFinite(weightInOunces) ||
    !Number.isFinite(pricePerOunce) ||
    !Number.isFinite(pricePerUnitWeight)
  ) {
    return null;
  }
  return {
    weight,
    weightUnit,
    weightInOunces,
    cost,
    currency,
    pricePerUnitWeight,
    pricePerOunce,
  };
}

export function compareProductOptions(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult
):
  | Pick<
      PricePerOunceResult,
      'cheaperOption' | 'savingsPerOunce' | 'savingsPercentage' | 'currency'
    >
  | { error: string } {
  if (optionA.currency !== optionB.currency) {
    return {
      error:
        'Please use the same currency for both options. Currency is denomination-only (no FX).',
    };
  }
  const a = optionA.pricePerOunce;
  const b = optionB.pricePerOunce;
  const max = Math.max(a, b);
  if (Math.abs(a - b) <= TIE_TOL * Math.max(1, max)) {
    return {
      cheaperOption: 'equal',
      savingsPerOunce: 0,
      savingsPercentage: 0,
      currency: optionA.currency,
    };
  }

  if (a < b) {
    const savings = b - a;
    return {
      cheaperOption: 'A',
      savingsPerOunce: savings,
      savingsPercentage: a === 0 ? null : (savings / a) * 100,
      currency: optionA.currency,
    };
  }

  const savings = a - b;
  return {
    cheaperOption: 'B',
    savingsPerOunce: savings,
    savingsPercentage: b === 0 ? null : (savings / b) * 100,
    currency: optionA.currency,
  };
}

export function buildPricePerOunceResult(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult
): PricePerOunceResult | { error: string } {
  const cmp = compareProductOptions(optionA, optionB);
  if ('error' in cmp) return cmp;
  return {
    optionA,
    optionB,
    cheaperOption: cmp.cheaperOption,
    savingsPerOunce: cmp.savingsPerOunce,
    savingsPercentage: cmp.savingsPercentage,
    currency: cmp.currency,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function parseOptionFields(raw: ProductOptionFields): {
  weight: number;
  weightUnit: WeightUnit;
  cost: number;
  currency: SupportedCurrency;
} | null {
  const weight = Number(raw.weight.trim().replace(/,/g, ''));
  const cost = Number(raw.cost.trim().replace(/,/g, ''));
  if (!Number.isFinite(weight) || !Number.isFinite(cost)) return null;
  return {
    weight,
    weightUnit: raw.weightUnit,
    cost,
    currency: raw.currency,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatResultSummary(
  result: PricePerOunceResult,
  pageUrl: string
): string {
  const money = (v: number) => formatMoney(v, result.currency);
  const fmtOpt = (label: string, o: ProductOptionResult) =>
    [
      `${label}: ${o.weight} ${o.weightUnit}, ${money(o.cost)}`,
      `  → ${money(o.pricePerUnitWeight)} / ${o.weightUnit}`,
      `  → ${money(o.pricePerOunce)} / oz`,
    ].join('\n');

  const pct =
    result.savingsPercentage == null
      ? 'n/a'
      : `${roundN(result.savingsPercentage, 2)}%`;

  const cheaperLine =
    result.cheaperOption === 'equal'
      ? 'Both options have the same price per ounce.'
      : `Option ${result.cheaperOption} is cheaper. You save ${money(result.savingsPerOunce)} / oz (${pct}).`;

  return [
    'Price per Ounce Calculator — Omega Calculators',
    '',
    fmtOpt('Option A', result.optionA),
    fmtOpt('Option B', result.optionB),
    '',
    cheaperLine,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
