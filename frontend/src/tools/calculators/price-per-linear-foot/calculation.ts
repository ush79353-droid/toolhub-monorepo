/**
 * Pure price-per-linear-foot engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  LengthUnit,
  MaterialOptionFields,
  MaterialOptionResult,
  PricePerLinearFootResult,
} from './types';
import {
  DISCLAIMER,
  FEET_PER_CM,
  FEET_PER_INCH,
  FEET_PER_METER,
  FEET_PER_MM,
  FEET_PER_YARD,
  MODEL_NOTE,
} from './types';

const TIE_TOL = 1e-12;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function convertLengthToFeet(
  length: number,
  unit: LengthUnit
): number {
  if (!Number.isFinite(length) || length < 0) return NaN;
  switch (unit) {
    case 'ft':
      return length;
    case 'in':
      return length * FEET_PER_INCH;
    case 'yd':
      return length * FEET_PER_YARD;
    case 'm':
      return length * FEET_PER_METER;
    case 'cm':
      return length * FEET_PER_CM;
    case 'mm':
      return length * FEET_PER_MM;
    default:
      return NaN;
  }
}

export function convertFeetToUnit(feet: number, unit: LengthUnit): number {
  if (!Number.isFinite(feet) || feet < 0) return NaN;
  switch (unit) {
    case 'ft':
      return feet;
    case 'in':
      return feet / FEET_PER_INCH;
    case 'yd':
      return feet / FEET_PER_YARD;
    case 'm':
      return feet / FEET_PER_METER;
    case 'cm':
      return feet / FEET_PER_CM;
    case 'mm':
      return feet / FEET_PER_MM;
    default:
      return NaN;
  }
}

export function calculatePricePerLinearFoot(
  cost: number,
  length: number,
  unit: LengthUnit
): number {
  const feet = convertLengthToFeet(length, unit);
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(feet) ||
    feet <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / feet;
}

export function calculatePricePerUnitLength(
  cost: number,
  length: number
): number {
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(length) ||
    length <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / length;
}

export function calculateOption(
  length: number,
  lengthUnit: LengthUnit,
  cost: number,
  currency: SupportedCurrency
): MaterialOptionResult | null {
  const lengthInFeet = convertLengthToFeet(length, lengthUnit);
  const pricePerLinearFoot = calculatePricePerLinearFoot(
    cost,
    length,
    lengthUnit
  );
  const pricePerUnitLength = calculatePricePerUnitLength(cost, length);
  if (
    !Number.isFinite(lengthInFeet) ||
    !Number.isFinite(pricePerLinearFoot) ||
    !Number.isFinite(pricePerUnitLength)
  ) {
    return null;
  }
  return {
    length,
    lengthUnit,
    lengthInFeet,
    cost,
    currency,
    pricePerUnitLength,
    pricePerLinearFoot,
  };
}

export function compareMaterialOptions(
  optionA: MaterialOptionResult,
  optionB: MaterialOptionResult
):
  | Pick<
      PricePerLinearFootResult,
      'cheaperOption' | 'savingsPerFoot' | 'savingsPercentage' | 'currency'
    >
  | { error: string } {
  if (optionA.currency !== optionB.currency) {
    return {
      error:
        'Please use the same currency for both options. Currency is denomination-only (no FX).',
    };
  }
  const a = optionA.pricePerLinearFoot;
  const b = optionB.pricePerLinearFoot;
  const max = Math.max(a, b);
  if (Math.abs(a - b) <= TIE_TOL * Math.max(1, max)) {
    return {
      cheaperOption: 'equal',
      savingsPerFoot: 0,
      savingsPercentage: 0,
      currency: optionA.currency,
    };
  }

  if (a < b) {
    const savings = b - a;
    return {
      cheaperOption: 'A',
      savingsPerFoot: savings,
      savingsPercentage: a === 0 ? null : (savings / a) * 100,
      currency: optionA.currency,
    };
  }

  const savings = a - b;
  return {
    cheaperOption: 'B',
    savingsPerFoot: savings,
    savingsPercentage: b === 0 ? null : (savings / b) * 100,
    currency: optionA.currency,
  };
}

export function buildPricePerLinearFootResult(
  optionA: MaterialOptionResult,
  optionB: MaterialOptionResult
): PricePerLinearFootResult | { error: string } {
  const cmp = compareMaterialOptions(optionA, optionB);
  if ('error' in cmp) return cmp;
  return {
    optionA,
    optionB,
    cheaperOption: cmp.cheaperOption,
    savingsPerFoot: cmp.savingsPerFoot,
    savingsPercentage: cmp.savingsPercentage,
    currency: cmp.currency,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function parseOptionFields(raw: MaterialOptionFields): {
  length: number;
  lengthUnit: LengthUnit;
  cost: number;
  currency: SupportedCurrency;
} | null {
  const length = Number(raw.length.trim().replace(/,/g, ''));
  const cost = Number(raw.cost.trim().replace(/,/g, ''));
  if (!Number.isFinite(length) || !Number.isFinite(cost)) return null;
  return {
    length,
    lengthUnit: raw.lengthUnit,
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
  result: PricePerLinearFootResult,
  pageUrl: string
): string {
  const money = (v: number) => formatMoney(v, result.currency);
  const fmtOpt = (label: string, o: MaterialOptionResult) =>
    [
      `${label}: ${o.length} ${o.lengthUnit}, ${money(o.cost)}`,
      `  → ${money(o.pricePerUnitLength)} / ${o.lengthUnit}`,
      `  → ${money(o.pricePerLinearFoot)} / ft`,
    ].join('\n');

  const pct =
    result.savingsPercentage == null
      ? 'n/a'
      : `${roundN(result.savingsPercentage, 2)}%`;

  const cheaperLine =
    result.cheaperOption === 'equal'
      ? 'Both options have the same price per linear foot.'
      : `Option ${result.cheaperOption} is cheaper. You save ${money(result.savingsPerFoot)} / ft (${pct}).`;

  return [
    'Price Per Linear Foot Calculator — Omega Calculators',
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
