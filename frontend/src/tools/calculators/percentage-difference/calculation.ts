/**
 * Percentage Difference — pure engine (no React / I/O).
 * Formula: |A−B| / ((|A|+|B|)/2) × 100
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalPrecision,
  type PercentageDifferenceResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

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

export function calculateAbsoluteDifference(
  a: number,
  b: number,
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  const v = Math.abs(a - b);
  return Number.isFinite(v) ? v : null;
}

/** Average of absolute magnitudes: (|A| + |B|) / 2 */
export function calculateAverageMagnitude(
  a: number,
  b: number,
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  const v = (Math.abs(a) + Math.abs(b)) / 2;
  return Number.isFinite(v) ? v : null;
}

/**
 * Percentage difference using average magnitude as denominator.
 * Returns null when both values are zero (undefined).
 */
export function calculatePercentageDifference(
  a: number,
  b: number,
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  const denom = calculateAverageMagnitude(a, b);
  if (denom == null || denom === 0) return null;
  const abs = calculateAbsoluteDifference(a, b);
  if (abs == null) return null;
  const v = (abs / denom) * 100;
  return Number.isFinite(v) ? v : null;
}

export function buildPercentageDifferenceResult(args: {
  a: number;
  b: number;
  precision: DecimalPrecision;
}): PercentageDifferenceResult | null {
  const { a, b, precision } = args;
  const f = (n: number) => formatFixed(n, precision);

  const abs = calculateAbsoluteDifference(a, b);
  const avg = calculateAverageMagnitude(a, b);
  const primary = calculatePercentageDifference(a, b);

  if (abs == null || avg == null || primary == null) return null;

  const ratio = abs / avg;

  return {
    percentageDifference: primary,
    absoluteDifference: abs,
    averageMagnitude: avg,
    formattedPrimary: f(primary),
    formattedAbsolute: f(abs),
    formattedAverage: f(avg),
    first: a,
    second: b,
    secondaryLines: [
      `First value: ${f(a)}`,
      `Second value: ${f(b)}`,
      `Absolute difference: ${f(abs)}`,
      `Average magnitude: ${f(avg)}`,
    ],
    steps: [
      `Step 1: Absolute difference |${f(a)} − ${f(b)}| = ${f(abs)}`,
      `Step 2: Average magnitude (|${f(a)}| + |${f(b)}|) / 2 = ${f(avg)}`,
      `Step 3: Divide. ${f(abs)} / ${f(avg)} = ${f(ratio)}`,
      `Step 4: Multiply by 100. ${f(ratio)} × 100 = ${f(primary)}%`,
    ],
    explanation: `Percentage difference between ${f(a)} and ${f(b)} = ${f(primary)}%`,
  };
}

export function formatResultSummary(
  result: PercentageDifferenceResult,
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
