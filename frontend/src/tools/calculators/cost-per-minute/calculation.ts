/**
 * Pure cost-per-minute engine — no React / Mongo / HTTP.
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  CostPerMinuteInput,
  CostPerMinuteResult,
  DurationUnit,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export const SECONDS_PER_MINUTE = 60;
export const MINUTES_PER_HOUR = 60;
export const MINUTES_PER_DAY = 1440;
export const SECONDS_PER_HOUR = 3600;
export const SECONDS_PER_DAY = 86400;

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function convertDurationToMinutes(
  duration: number,
  unit: DurationUnit
): number {
  if (!Number.isFinite(duration) || duration < 0) return NaN;
  switch (unit) {
    case 'sec':
      return duration / SECONDS_PER_MINUTE;
    case 'min':
      return duration;
    case 'hr':
      return duration * MINUTES_PER_HOUR;
    case 'day':
      return duration * MINUTES_PER_DAY;
  }
}

export function convertMinutesToSelectedUnit(
  minutes: number,
  unit: DurationUnit
): number {
  if (!Number.isFinite(minutes) || minutes < 0) return NaN;
  switch (unit) {
    case 'sec':
      return minutes * SECONDS_PER_MINUTE;
    case 'min':
      return minutes;
    case 'hr':
      return minutes / MINUTES_PER_HOUR;
    case 'day':
      return minutes / MINUTES_PER_DAY;
  }
}

export function convertDurationToSeconds(
  duration: number,
  unit: DurationUnit
): number {
  const minutes = convertDurationToMinutes(duration, unit);
  if (!Number.isFinite(minutes)) return NaN;
  return minutes * SECONDS_PER_MINUTE;
}

export function calculateCostPerMinute(
  cost: number,
  duration: number,
  unit: DurationUnit
): number {
  const minutes = convertDurationToMinutes(duration, unit);
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(minutes) ||
    minutes <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / minutes;
}

export function calculateCostPerSelectedUnit(
  cost: number,
  duration: number
): number {
  if (
    !Number.isFinite(cost) ||
    !Number.isFinite(duration) ||
    duration <= 0 ||
    cost < 0
  ) {
    return NaN;
  }
  return cost / duration;
}

export function calculateCostPerDuration(
  duration: number,
  durationUnit: DurationUnit,
  cost: number,
  currency: SupportedCurrency
): CostPerMinuteResult | null {
  const durationInMinutes = convertDurationToMinutes(duration, durationUnit);
  const durationInSeconds = convertDurationToSeconds(duration, durationUnit);
  const costPerMinute = calculateCostPerMinute(cost, duration, durationUnit);
  const costPerSelectedUnit = calculateCostPerSelectedUnit(cost, duration);
  if (
    !Number.isFinite(durationInMinutes) ||
    !Number.isFinite(durationInSeconds) ||
    !Number.isFinite(costPerMinute) ||
    !Number.isFinite(costPerSelectedUnit)
  ) {
    return null;
  }
  return {
    duration,
    durationUnit,
    durationInMinutes,
    durationInSeconds,
    cost,
    currency,
    costPerMinute,
    costPerSelectedUnit,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatResultSummary(
  result: CostPerMinuteResult,
  pageUrl: string
): string {
  const money = (v: number) => formatMoney(v, result.currency);
  return [
    'Cost per Minute Calculator — Omega Calculators',
    '',
    `Duration: ${result.duration} ${result.durationUnit} (${roundN(result.durationInMinutes, 6)} min)`,
    `Cost: ${money(result.cost)}`,
    `Cost per ${result.durationUnit}: ${money(result.costPerSelectedUnit)}`,
    `Cost per minute: ${money(result.costPerMinute)}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

export function parseInputNumbers(input: CostPerMinuteInput): {
  duration: number;
  cost: number;
} | null {
  const d = Number(input.duration.trim().replace(/,/g, ''));
  const c = Number(input.cost.trim().replace(/,/g, ''));
  if (!Number.isFinite(d) || !Number.isFinite(c)) return null;
  return { duration: d, cost: c };
}
