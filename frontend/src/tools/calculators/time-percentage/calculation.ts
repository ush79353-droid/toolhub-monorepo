/**
 * Time Percentage — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  TIME_UNITS,
  type DecimalPrecision,
  type TimePercentageResult,
  type TimeUnit,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

/** Seconds per unit. Months = 30×86400; years = 365×86400 (documented convention). */
export const SECONDS_PER_UNIT: Readonly<Record<TimeUnit, number>> = {
  seconds: 1,
  minutes: 60,
  hours: 3600,
  days: 86_400,
  weeks: 604_800,
  months: 30 * 86_400,
  years: 365 * 86_400,
};

export function parseNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatFixed(
  value: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** precision;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  const normalized = Object.is(rounded, -0) ? 0 : rounded;
  return normalized.toFixed(precision);
}

export function unitLabel(unit: TimeUnit): string {
  return TIME_UNITS.find((u) => u.id === unit)?.label ?? unit;
}

export function convertTimeToSeconds(
  amount: number,
  unit: TimeUnit,
): number | null {
  if (!Number.isFinite(amount)) return null;
  const factor = SECONDS_PER_UNIT[unit];
  const v = amount * factor;
  return Number.isFinite(v) ? v : null;
}

export function normalizeTimeDuration(
  amount: number,
  unit: TimeUnit,
): number | null {
  return convertTimeToSeconds(amount, unit);
}

/** (first / second) × 100 after normalizing to seconds. Null if second ≤ 0. */
export function calculateTimePercentage(
  firstAmount: number,
  firstUnit: TimeUnit,
  secondAmount: number,
  secondUnit: TimeUnit,
): number | null {
  if (!(firstAmount >= 0) || !(secondAmount >= 0)) return null;
  const firstSec = convertTimeToSeconds(firstAmount, firstUnit);
  const secondSec = convertTimeToSeconds(secondAmount, secondUnit);
  if (firstSec == null || secondSec == null) return null;
  if (secondSec === 0) return null;
  const v = (firstSec / secondSec) * 100;
  return Number.isFinite(v) ? v : null;
}

export function buildTimePercentageResult(args: {
  firstAmount: number;
  firstUnit: TimeUnit;
  secondAmount: number;
  secondUnit: TimeUnit;
  precision: DecimalPrecision;
}): TimePercentageResult | null {
  const {
    firstAmount,
    firstUnit,
    secondAmount,
    secondUnit,
    precision,
  } = args;
  const f = (n: number) => formatFixed(n, precision);

  const firstSeconds = convertTimeToSeconds(firstAmount, firstUnit);
  const secondSeconds = convertTimeToSeconds(secondAmount, secondUnit);
  if (firstSeconds == null || secondSeconds == null) return null;
  if (secondSeconds === 0) return null;

  const percentage = calculateTimePercentage(
    firstAmount,
    firstUnit,
    secondAmount,
    secondUnit,
  );
  if (percentage == null) return null;

  const firstLabel = `${f(firstAmount)} ${unitLabel(firstUnit).toLowerCase()}`;
  const secondLabel = `${f(secondAmount)} ${unitLabel(secondUnit).toLowerCase()}`;

  return {
    percentage,
    firstSeconds,
    secondSeconds,
    formattedPrimary: f(percentage),
    formattedFirstSeconds: f(firstSeconds),
    formattedSecondSeconds: f(secondSeconds),
    firstLabel,
    secondLabel,
    secondaryLines: [
      `First duration: ${firstLabel} (${f(firstSeconds)} s)`,
      `Second duration: ${secondLabel} (${f(secondSeconds)} s)`,
      `Percentage: ${f(percentage)}%`,
    ],
    steps: [
      `Step 1: Convert first → ${f(firstSeconds)} seconds`,
      `Step 2: Convert second → ${f(secondSeconds)} seconds`,
      `Step 3: Divide. ${f(firstSeconds)} / ${f(secondSeconds)} = ${f(firstSeconds / secondSeconds)}`,
      `Step 4: Multiply by 100. ${f(firstSeconds / secondSeconds)} × 100 = ${f(percentage)}%`,
    ],
    explanation: `${firstLabel} is ${f(percentage)}% of ${secondLabel}`,
  };
}

export function formatResultSummary(
  result: TimePercentageResult,
  pageUrl: string,
): string {
  return [
    `${result.formattedPrimary}%`,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
