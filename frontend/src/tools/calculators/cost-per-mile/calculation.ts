/**
 * Pure cost-per-mile engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  CostOptionFields,
  CostOptionResult,
  CostPerMileResult,
  DistanceUnit,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

/** Exact international mile definition. */
export const KM_PER_MILE = 1.609344;
export const MILES_PER_KM = 1 / KM_PER_MILE; // ≈ 0.621371192237334

const TIE_TOL = 1e-12;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function convertDistanceToMiles(
  distance: number,
  unit: DistanceUnit
): number {
  if (!Number.isFinite(distance) || distance < 0) return NaN;
  return unit === 'mi' ? distance : distance * MILES_PER_KM;
}

export function convertMilesToUnit(
  miles: number,
  unit: DistanceUnit
): number {
  if (!Number.isFinite(miles) || miles < 0) return NaN;
  return unit === 'mi' ? miles : miles * KM_PER_MILE;
}

export function calculateCostPerMile(
  cost: number,
  distance: number,
  unit: DistanceUnit
): number {
  const miles = convertDistanceToMiles(distance, unit);
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(miles) ||
    miles <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / miles;
}

export function calculatePricePerDistance(
  cost: number,
  distance: number
): number {
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(distance) ||
    distance <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / distance;
}

export function calculateOption(
  distance: number,
  distanceUnit: DistanceUnit,
  cost: number,
  currency: SupportedCurrency
): CostOptionResult | null {
  const distanceInMiles = convertDistanceToMiles(distance, distanceUnit);
  const pricePerMile = calculateCostPerMile(cost, distance, distanceUnit);
  const pricePerDistance = calculatePricePerDistance(cost, distance);
  if (
    !Number.isFinite(distanceInMiles) ||
    !Number.isFinite(pricePerMile) ||
    !Number.isFinite(pricePerDistance)
  ) {
    return null;
  }
  return {
    distance,
    distanceUnit,
    distanceInMiles,
    cost,
    currency,
    pricePerDistance,
    pricePerMile,
  };
}

export function compareCostOptions(
  optionA: CostOptionResult,
  optionB: CostOptionResult
): Pick<
  CostPerMileResult,
  'cheaperOption' | 'savingsPerMile' | 'savingsPercentage' | 'currency'
> | { error: string } {
  if (optionA.currency !== optionB.currency) {
    return {
      error:
        'Both options must use the same currency to compare. Currency is denomination-only (no FX).',
    };
  }
  const a = optionA.pricePerMile;
  const b = optionB.pricePerMile;
  const max = Math.max(a, b);
  if (Math.abs(a - b) <= TIE_TOL * Math.max(1, max)) {
    return {
      cheaperOption: 'equal',
      savingsPerMile: 0,
      savingsPercentage: 0,
      currency: optionA.currency,
    };
  }
  if (a < b) {
    return {
      cheaperOption: 'A',
      savingsPerMile: b - a,
      savingsPercentage: ((b - a) / max) * 100,
      currency: optionA.currency,
    };
  }
  return {
    cheaperOption: 'B',
    savingsPerMile: a - b,
    savingsPercentage: ((a - b) / max) * 100,
    currency: optionA.currency,
  };
}

export function buildCostPerMileResult(
  optionA: CostOptionResult,
  optionB: CostOptionResult
): CostPerMileResult | { error: string } {
  const cmp = compareCostOptions(optionA, optionB);
  if ('error' in cmp) return cmp;
  return {
    optionA,
    optionB,
    cheaperOption: cmp.cheaperOption,
    savingsPerMile: cmp.savingsPerMile,
    savingsPercentage: cmp.savingsPercentage,
    currency: cmp.currency,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function parseOptionFields(
  raw: CostOptionFields
): {
  distance: number;
  distanceUnit: DistanceUnit;
  cost: number;
  currency: SupportedCurrency;
} | null {
  const d = Number(raw.distance.trim().replace(/,/g, ''));
  const c = Number(raw.cost.trim().replace(/,/g, ''));
  if (!Number.isFinite(d) || !Number.isFinite(c)) return null;
  return {
    distance: d,
    distanceUnit: raw.distanceUnit,
    cost: c,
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
  result: CostPerMileResult,
  pageUrl: string
): string {
  const money = (v: number) => formatMoney(v, result.currency);
  const fmtOpt = (label: string, o: CostOptionResult) =>
    [
      `${label}: ${o.distance} ${o.distanceUnit}, ${money(o.cost)}`,
      `  → ${money(o.pricePerDistance)} / ${o.distanceUnit}`,
      `  → ${money(o.pricePerMile)} / mi`,
    ].join('\n');

  const cheaperLine =
    result.cheaperOption === 'equal'
      ? 'Both options have the same cost per mile.'
      : `Option ${result.cheaperOption} is cheaper. You save ${money(result.savingsPerMile)} / mi (${roundN(result.savingsPercentage, 2)}%).`;

  return [
    'Cost per Mile Calculator — Omega Calculators',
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
