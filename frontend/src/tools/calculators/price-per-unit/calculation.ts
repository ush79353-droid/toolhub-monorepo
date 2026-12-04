/**
 * Pure price-per-unit engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  AreaUnit,
  ItemUnit,
  LengthUnit,
  MeasureKind,
  MeasureUnit,
  ProductOptionFields,
  ProductOptionResult,
  PricePerUnitResult,
  VolumeUnit,
  WeightUnit,
} from './types';
import {
  DISCLAIMER,
  G_PER,
  M2_PER,
  ML_PER,
  MODEL_NOTE,
  M_PER,
  PIECES_PER,
  baseUnitLabel,
  unitsForKind,
} from './types';

const TIE_TOL = 1e-12;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function isUnitForKind(unit: MeasureUnit, kind: MeasureKind): boolean {
  return unitsForKind(kind).some((u) => u.value === unit);
}

export function unitLabel(unit: MeasureUnit, kind: MeasureKind): string {
  return unitsForKind(kind).find((u) => u.value === unit)?.label ?? String(unit);
}

export function toBase(
  amount: number,
  unit: MeasureUnit,
  kind: MeasureKind
): number {
  if (!Number.isFinite(amount) || amount < 0) return NaN;
  if (!isUnitForKind(unit, kind)) return NaN;
  switch (kind) {
    case 'weight':
      return amount * G_PER[unit as WeightUnit];
    case 'volume':
      return amount * ML_PER[unit as VolumeUnit];
    case 'item':
      return amount * PIECES_PER[unit as ItemUnit];
    case 'length':
      return amount * M_PER[unit as LengthUnit];
    case 'area':
      return amount * M2_PER[unit as AreaUnit];
  }
}

export function fromBase(
  baseAmount: number,
  unit: MeasureUnit,
  kind: MeasureKind
): number {
  const factor = toBase(1, unit, kind);
  if (!Number.isFinite(baseAmount) || !Number.isFinite(factor) || factor <= 0) {
    return NaN;
  }
  return baseAmount / factor;
}

export function calculatePricePerUnit(
  cost: number,
  quantity: number
): number {
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(quantity) ||
    quantity <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / quantity;
}

export function calculateOption(
  quantity: number,
  unit: MeasureUnit,
  cost: number,
  currency: SupportedCurrency,
  kind: MeasureKind
): ProductOptionResult | null {
  const quantityBase = toBase(quantity, unit, kind);
  const pricePerUnit = calculatePricePerUnit(cost, quantity);
  const pricePerBase = calculatePricePerUnit(cost, quantityBase);
  if (
    !Number.isFinite(quantityBase) ||
    !Number.isFinite(pricePerUnit) ||
    !Number.isFinite(pricePerBase)
  ) {
    return null;
  }
  return {
    quantity,
    unit,
    quantityBase,
    cost,
    currency,
    pricePerUnit,
    pricePerBase,
  };
}

export function compareProductOptions(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult,
  kind: MeasureKind
):
  | Pick<
      PricePerUnitResult,
      | 'cheaperOption'
      | 'savingsPerBase'
      | 'savingsPercentage'
      | 'currency'
      | 'baseUnitLabel'
    >
  | { error: string } {
  if (optionA.currency !== optionB.currency) {
    return {
      error:
        'Please use the same currency for both options. Currency is denomination-only (no FX).',
    };
  }
  const a = optionA.pricePerBase;
  const b = optionB.pricePerBase;
  const max = Math.max(a, b);
  if (Math.abs(a - b) <= TIE_TOL * Math.max(1, max)) {
    return {
      cheaperOption: 'equal',
      savingsPerBase: 0,
      savingsPercentage: 0,
      currency: optionA.currency,
      baseUnitLabel: baseUnitLabel(kind),
    };
  }

  if (a < b) {
    const savings = b - a;
    return {
      cheaperOption: 'A',
      savingsPerBase: savings,
      savingsPercentage: a === 0 ? null : (savings / a) * 100,
      currency: optionA.currency,
      baseUnitLabel: baseUnitLabel(kind),
    };
  }

  const savings = a - b;
  return {
    cheaperOption: 'B',
    savingsPerBase: savings,
    savingsPercentage: b === 0 ? null : (savings / b) * 100,
    currency: optionA.currency,
    baseUnitLabel: baseUnitLabel(kind),
  };
}

export function buildPricePerUnitResult(
  optionA: ProductOptionResult,
  optionB: ProductOptionResult,
  kind: MeasureKind
): PricePerUnitResult | { error: string } {
  const cmp = compareProductOptions(optionA, optionB, kind);
  if ('error' in cmp) return cmp;
  return {
    kind,
    optionA,
    optionB,
    cheaperOption: cmp.cheaperOption,
    savingsPerBase: cmp.savingsPerBase,
    savingsPercentage: cmp.savingsPercentage,
    currency: cmp.currency,
    baseUnitLabel: cmp.baseUnitLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function parseOptionFields(raw: ProductOptionFields): {
  quantity: number;
  unit: MeasureUnit;
  cost: number;
  currency: SupportedCurrency;
} | null {
  const quantity = Number(raw.quantity.trim().replace(/,/g, ''));
  const cost = Number(raw.cost.trim().replace(/,/g, ''));
  if (!Number.isFinite(quantity) || !Number.isFinite(cost)) return null;
  return {
    quantity,
    unit: raw.unit,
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

/** Convert price-per-base into price-per-selected-unit for display of savings in Option A units. */
export function savingsInUnit(
  savingsPerBase: number,
  unit: MeasureUnit,
  kind: MeasureKind
): number {
  const basePerUnit = toBase(1, unit, kind);
  if (!Number.isFinite(savingsPerBase) || !Number.isFinite(basePerUnit)) {
    return NaN;
  }
  return savingsPerBase * basePerUnit;
}

export function formatResultSummary(
  result: PricePerUnitResult,
  pageUrl: string
): string {
  const money = (v: number) => formatMoney(v, result.currency);
  const fmtOpt = (label: string, o: ProductOptionResult) =>
    [
      `${label}: ${o.quantity} ${unitLabel(o.unit, result.kind)}, ${money(o.cost)}`,
      `  → ${money(o.pricePerUnit)} / ${unitLabel(o.unit, result.kind)}`,
    ].join('\n');

  const pct =
    result.savingsPercentage == null
      ? 'n/a'
      : `${roundN(result.savingsPercentage, 2)}%`;

  const savingsDisplay = savingsInUnit(
    result.savingsPerBase,
    result.optionA.unit,
    result.kind
  );
  const savingsUnit = unitLabel(result.optionA.unit, result.kind);

  const cheaperLine =
    result.cheaperOption === 'equal'
      ? 'Both options have the same unit price.'
      : `Option ${result.cheaperOption} is cheaper. You save ${money(savingsDisplay)} / ${savingsUnit} (${pct}).`;

  return [
    'Price Per Unit Calculator — Omega Calculators',
    `Type: ${result.kind}`,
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
