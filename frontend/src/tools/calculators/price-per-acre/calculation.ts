/**
 * Pure price-per-acre engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  LandAreaUnit,
  LandOptionFields,
  LandOptionResult,
  PricePerAcreResult,
} from './types';
import {
  ACRES_PER_HECTARE,
  DISCLAIMER,
  MODEL_NOTE,
  SQ_FT_PER_ACRE,
  SQ_M_PER_ACRE,
  SQ_YD_PER_ACRE,
} from './types';

const TIE_TOL = 1e-12;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

/** Convert any supported land-area unit into acres. */
export function convertLandAreaToAcres(
  area: number,
  unit: LandAreaUnit
): number {
  if (!Number.isFinite(area) || area < 0) return NaN;
  switch (unit) {
    case 'acre':
      return area;
    case 'sqft':
      return area / SQ_FT_PER_ACRE;
    case 'sqm':
      return area / SQ_M_PER_ACRE;
    case 'hectare':
      return area * ACRES_PER_HECTARE;
    case 'sqyd':
      return (area * 9) / SQ_FT_PER_ACRE; // = area / 4840
    default:
      return NaN;
  }
}

export function convertAcresToUnit(
  acres: number,
  unit: LandAreaUnit
): number {
  if (!Number.isFinite(acres) || acres < 0) return NaN;
  switch (unit) {
    case 'acre':
      return acres;
    case 'sqft':
      return acres * SQ_FT_PER_ACRE;
    case 'sqm':
      return acres * SQ_M_PER_ACRE;
    case 'hectare':
      return acres / ACRES_PER_HECTARE;
    case 'sqyd':
      return acres * SQ_YD_PER_ACRE;
    default:
      return NaN;
  }
}

export function calculatePricePerAcre(
  cost: number,
  area: number,
  unit: LandAreaUnit
): number {
  const acres = convertLandAreaToAcres(area, unit);
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(acres) ||
    acres <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / acres;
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
  areaUnit: LandAreaUnit,
  cost: number,
  currency: SupportedCurrency
): LandOptionResult | null {
  const areaInAcres = convertLandAreaToAcres(area, areaUnit);
  const pricePerAcre = calculatePricePerAcre(cost, area, areaUnit);
  const pricePerUnitArea = calculatePricePerUnitArea(cost, area);
  if (
    !Number.isFinite(areaInAcres) ||
    !Number.isFinite(pricePerAcre) ||
    !Number.isFinite(pricePerUnitArea)
  ) {
    return null;
  }
  return {
    area,
    areaUnit,
    areaInAcres,
    cost,
    currency,
    pricePerUnitArea,
    pricePerAcre,
  };
}

export function compareLandOptions(
  optionA: LandOptionResult,
  optionB: LandOptionResult
):
  | Pick<
      PricePerAcreResult,
      'cheaperOption' | 'savingsPerAcre' | 'savingsPercentage' | 'currency'
    >
  | { error: string } {
  if (optionA.currency !== optionB.currency) {
    return {
      error:
        'Please use the same currency for both options. Currency is denomination-only (no FX).',
    };
  }
  const a = optionA.pricePerAcre;
  const b = optionB.pricePerAcre;
  const max = Math.max(a, b);
  if (Math.abs(a - b) <= TIE_TOL * Math.max(1, max)) {
    return {
      cheaperOption: 'equal',
      savingsPerAcre: 0,
      savingsPercentage: 0,
      currency: optionA.currency,
    };
  }

  if (a < b) {
    const savings = b - a;
    return {
      cheaperOption: 'A',
      savingsPerAcre: savings,
      savingsPercentage: a === 0 ? null : (savings / a) * 100,
      currency: optionA.currency,
    };
  }

  const savings = a - b;
  return {
    cheaperOption: 'B',
    savingsPerAcre: savings,
    savingsPercentage: b === 0 ? null : (savings / b) * 100,
    currency: optionA.currency,
  };
}

export function buildPricePerAcreResult(
  optionA: LandOptionResult,
  optionB: LandOptionResult
): PricePerAcreResult | { error: string } {
  const cmp = compareLandOptions(optionA, optionB);
  if ('error' in cmp) return cmp;
  return {
    optionA,
    optionB,
    cheaperOption: cmp.cheaperOption,
    savingsPerAcre: cmp.savingsPerAcre,
    savingsPercentage: cmp.savingsPercentage,
    currency: cmp.currency,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function parseOptionFields(raw: LandOptionFields): {
  area: number;
  areaUnit: LandAreaUnit;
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

export function formatResultSummary(
  result: PricePerAcreResult,
  pageUrl: string
): string {
  const money = (v: number) => formatMoney(v, result.currency);
  const fmtOpt = (label: string, o: LandOptionResult) =>
    [
      `${label}: ${o.area} ${o.areaUnit}, ${money(o.cost)}`,
      `  → ${money(o.pricePerUnitArea)} / ${o.areaUnit}`,
      `  → ${money(o.pricePerAcre)} / acre`,
    ].join('\n');

  const pct =
    result.savingsPercentage == null
      ? 'n/a'
      : `${roundN(result.savingsPercentage, 2)}%`;

  const cheaperLine =
    result.cheaperOption === 'equal'
      ? 'Both land options have the same price per acre.'
      : `Land Option ${result.cheaperOption} is cheaper. You save ${money(result.savingsPerAcre)} / acre (${pct}).`;

  return [
    'Price per Acre Calculator — Omega Calculators',
    '',
    fmtOpt('Land Option A', result.optionA),
    fmtOpt('Land Option B', result.optionB),
    '',
    cheaperLine,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
