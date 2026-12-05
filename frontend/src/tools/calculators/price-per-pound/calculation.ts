/**
 * Pure price-per-pound engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX). Weight lb only (not fl oz).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  ProductOptionFields,
  ProductOptionResult,
  PricePerPoundResult,
  WeightUnit,
} from './types';
import {
  DISCLAIMER,
  LB_PER_GRAM,
  LB_PER_KG,
  LB_PER_MG,
  LB_PER_OZ,
  MODEL_NOTE,
} from './types';

const TIE_TOL = 1e-12;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function convertWeightToPounds(
  weight: number,
  unit: WeightUnit
): number {
  if (!Number.isFinite(weight) || weight < 0) return NaN;
  switch (unit) {
    case 'lb':
      return weight;
    case 'oz':
      return weight * LB_PER_OZ;
    case 'g':
      return weight * LB_PER_GRAM;
    case 'kg':
      return weight * LB_PER_KG;
    case 'mg':
      return weight * LB_PER_MG;
    default:
      return NaN;
  }
}

export function convertPoundsToUnit(
  pounds: number,
  unit: WeightUnit
): number {
  if (!Number.isFinite(pounds) || pounds < 0) return NaN;
  switch (unit) {
    case 'lb':
      return pounds;
    case 'oz':
      return pounds / LB_PER_OZ;
    case 'g':
      return pounds / LB_PER_GRAM;
    case 'kg':
      return pounds / LB_PER_KG;
    case 'mg':
      return pounds / LB_PER_MG;
    default:
      return NaN;
  }
}

export function calculatePricePerPound(
  cost: number,
  weight: number,
  unit: WeightUnit
): number {
  const lb = convertWeightToPounds(weight, unit);
  if (!Number.isFinite(cost) || !Number.isFinite(lb) || lb <= 0 || cost < 0) {
    return NaN;
  }
  return cost / lb;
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
  const weightInPounds = convertWeightToPounds(weight, weightUnit);
  const pricePerPound = calculatePricePerPound(cost, weight, weightUnit);
  const pricePerUnitWeight = calculatePricePerUnitWeight(cost, weight);
  if (
    !Number.isFinite(weightInPounds) ||
    !Number.isFinite(pricePerPound) ||
    !Number.isFinite(pricePerUnitWeight)
  ) {
    return null;
  }
  return {
    weight,
    weightUnit,
    weightInPounds,
    cost,
    currency,
    pricePerUnitWeight,
    pricePerPound,
  };
}

export function compareProductOptions(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult
):
  | Pick<
      PricePerPoundResult,
      'cheaperOption' | 'savingsPerPound' | 'savingsPercentage' | 'currency'
    >
  | { error: string } {
  if (optionA.currency !== optionB.currency) {
    return {
      error:
        'Please use the same currency for both options. Currency is denomination-only (no FX).',
    };
  }
  const a = optionA.pricePerPound;
  const b = optionB.pricePerPound;
  const max = Math.max(a, b);
  if (Math.abs(a - b) <= TIE_TOL * Math.max(1, max)) {
    return {
      cheaperOption: 'equal',
      savingsPerPound: 0,
      savingsPercentage: 0,
      currency: optionA.currency,
    };
  }

  if (a < b) {
    const savings = b - a;
    return {
      cheaperOption: 'A',
      savingsPerPound: savings,
      savingsPercentage: a === 0 ? null : (savings / a) * 100,
      currency: optionA.currency,
    };
  }

  const savings = a - b;
  return {
    cheaperOption: 'B',
    savingsPerPound: savings,
    savingsPercentage: b === 0 ? null : (savings / b) * 100,
    currency: optionA.currency,
  };
}

export function buildPricePerPoundResult(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult
): PricePerPoundResult | { error: string } {
  const cmp = compareProductOptions(optionA, optionB);
  if ('error' in cmp) return cmp;
  return {
    optionA,
    optionB,
    cheaperOption: cmp.cheaperOption,
    savingsPerPound: cmp.savingsPerPound,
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
  result: PricePerPoundResult,
  pageUrl: string
): string {
  const money = (v: number) => formatMoney(v, result.currency);
  const fmtOpt = (label: string, o: ProductOptionResult) =>
    [
      `${label}: ${o.weight} ${o.weightUnit}, ${money(o.cost)}`,
      `  → ${money(o.pricePerUnitWeight)} / ${o.weightUnit}`,
      `  → ${money(o.pricePerPound)} / lb`,
    ].join('\n');

  const pct =
    result.savingsPercentage == null
      ? 'n/a'
      : `${roundN(result.savingsPercentage, 2)}%`;

  const cheaperLine =
    result.cheaperOption === 'equal'
      ? 'Both options have the same price per pound.'
      : `Option ${result.cheaperOption} is cheaper. You save ${money(result.savingsPerPound)} / lb (${pct}).`;

  return [
    'Price per Pound Calculator — Omega Calculators',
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
