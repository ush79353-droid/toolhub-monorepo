/**
 * Pure price-per-square-inch engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  AreaUnit,
  ProductOptionFields,
  ProductOptionResult,
  PricePerSquareInchResult,
} from './types';
import {
  DISCLAIMER,
  MODEL_NOTE,
  SQIN_PER_SQCM,
  SQIN_PER_SQFT,
  SQIN_PER_SQM,
  SQIN_PER_SQMM,
  SQIN_PER_SQYD,
} from './types';

const TIE_TOL = 1e-12;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function convertAreaToSquareInches(
  area: number,
  unit: AreaUnit
): number {
  if (!Number.isFinite(area) || area < 0) return NaN;
  switch (unit) {
    case 'sqin':
      return area;
    case 'sqft':
      return area * SQIN_PER_SQFT;
    case 'sqyd':
      return area * SQIN_PER_SQYD;
    case 'sqcm':
      return area * SQIN_PER_SQCM;
    case 'sqm':
      return area * SQIN_PER_SQM;
    case 'sqmm':
      return area * SQIN_PER_SQMM;
    default:
      return NaN;
  }
}

export function convertSquareInchesToArea(
  sqin: number,
  unit: AreaUnit
): number {
  if (!Number.isFinite(sqin) || sqin < 0) return NaN;
  switch (unit) {
    case 'sqin':
      return sqin;
    case 'sqft':
      return sqin / SQIN_PER_SQFT;
    case 'sqyd':
      return sqin / SQIN_PER_SQYD;
    case 'sqcm':
      return sqin / SQIN_PER_SQCM;
    case 'sqm':
      return sqin / SQIN_PER_SQM;
    case 'sqmm':
      return sqin / SQIN_PER_SQMM;
    default:
      return NaN;
  }
}

export function calculatePricePerSquareInch(
  cost: number,
  area: number,
  unit: AreaUnit
): number {
  const sqin = convertAreaToSquareInches(area, unit);
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(sqin) ||
    sqin <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / sqin;
}

export function calculatePricePerUnitArea(
  cost: number,
  area: number
): number {
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(area) ||
    area <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / area;
}

export function calculateOption(
  area: number,
  areaUnit: AreaUnit,
  cost: number,
  currency: SupportedCurrency
): ProductOptionResult | null {
  const areaInSquareInches = convertAreaToSquareInches(area, areaUnit);
  const pricePerSquareInch = calculatePricePerSquareInch(
    cost,
    area,
    areaUnit
  );
  const pricePerUnitArea = calculatePricePerUnitArea(cost, area);
  if (
    !Number.isFinite(areaInSquareInches) ||
    !Number.isFinite(pricePerSquareInch) ||
    !Number.isFinite(pricePerUnitArea)
  ) {
    return null;
  }
  return {
    area,
    areaUnit,
    areaInSquareInches,
    cost,
    currency,
    pricePerUnitArea,
    pricePerSquareInch,
  };
}

export function compareProductOptions(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult
):
  | Pick<
      PricePerSquareInchResult,
      | 'cheaperOption'
      | 'savingsPerSquareInch'
      | 'savingsPercentage'
      | 'currency'
    >
  | { error: string } {
  if (optionA.currency !== optionB.currency) {
    return {
      error:
        'Please use the same currency for both options. Currency is denomination-only (no FX).',
    };
  }
  const a = optionA.pricePerSquareInch;
  const b = optionB.pricePerSquareInch;
  const max = Math.max(a, b);
  if (Math.abs(a - b) <= TIE_TOL * Math.max(1, max)) {
    return {
      cheaperOption: 'equal',
      savingsPerSquareInch: 0,
      savingsPercentage: 0,
      currency: optionA.currency,
    };
  }

  if (a < b) {
    const savings = b - a;
    return {
      cheaperOption: 'A',
      savingsPerSquareInch: savings,
      savingsPercentage: a === 0 ? null : (savings / a) * 100,
      currency: optionA.currency,
    };
  }

  const savings = a - b;
  return {
    cheaperOption: 'B',
    savingsPerSquareInch: savings,
    savingsPercentage: b === 0 ? null : (savings / b) * 100,
    currency: optionA.currency,
  };
}

export function buildPricePerSquareInchResult(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult
): PricePerSquareInchResult | { error: string } {
  const cmp = compareProductOptions(optionA, optionB);
  if ('error' in cmp) return cmp;
  return {
    optionA,
    optionB,
    cheaperOption: cmp.cheaperOption,
    savingsPerSquareInch: cmp.savingsPerSquareInch,
    savingsPercentage: cmp.savingsPercentage,
    currency: cmp.currency,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function parseOptionFields(raw: ProductOptionFields): {
  area: number;
  areaUnit: AreaUnit;
  cost: number;
  currency: SupportedCurrency;
} | null {
  const area = Number(raw.area.trim().replace(/,/g, ''));
  const cost = Number(raw.cost.trim().replace(/,/g, ''));
  if (!Number.isFinite(area) || !Number.isFinite(cost)) return null;
  return {
    area,
    areaUnit: raw.areaUnit,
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

export function areaUnitLabel(unit: AreaUnit): string {
  switch (unit) {
    case 'sqin':
      return 'in²';
    case 'sqft':
      return 'ft²';
    case 'sqcm':
      return 'cm²';
    case 'sqm':
      return 'm²';
    case 'sqmm':
      return 'mm²';
    case 'sqyd':
      return 'yd²';
    default:
      return unit;
  }
}

export function formatResultSummary(
  result: PricePerSquareInchResult,
  pageUrl: string
): string {
  const money = (v: number) => formatMoney(v, result.currency);
  const fmtOpt = (label: string, o: ProductOptionResult) =>
    [
      `${label}: ${o.area} ${areaUnitLabel(o.areaUnit)}, ${money(o.cost)}`,
      `  → ${money(o.pricePerUnitArea)} / ${areaUnitLabel(o.areaUnit)}`,
      `  → ${money(o.pricePerSquareInch)} / in²`,
    ].join('\n');

  const pct =
    result.savingsPercentage == null
      ? 'n/a'
      : `${roundN(result.savingsPercentage, 2)}%`;

  const cheaperLine =
    result.cheaperOption === 'equal'
      ? 'Both options have the same price per square inch.'
      : `Option ${result.cheaperOption} is cheaper. You save ${money(result.savingsPerSquareInch)} / in² (${pct}).`;

  return [
    'Price Per Square Inch Calculator — Omega Calculators',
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
