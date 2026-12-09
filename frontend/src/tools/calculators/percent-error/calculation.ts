/**
 * Percent Error — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalPrecision,
  type PercentErrorResult,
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

export function calculateAbsoluteError(
  trueValue: number,
  observedValue: number,
): number | null {
  if (!Number.isFinite(trueValue) || !Number.isFinite(observedValue)) {
    return null;
  }
  const v = Math.abs(trueValue - observedValue);
  return Number.isFinite(v) ? v : null;
}

export function calculateSignedError(
  trueValue: number,
  observedValue: number,
): number | null {
  if (!Number.isFinite(trueValue) || !Number.isFinite(observedValue)) {
    return null;
  }
  const v = observedValue - trueValue;
  return Number.isFinite(v) ? v : null;
}

/** |TV−OV| / |TV|. Null if trueValue === 0. */
export function calculateRelativeError(
  trueValue: number,
  observedValue: number,
): number | null {
  if (!Number.isFinite(trueValue) || !Number.isFinite(observedValue)) {
    return null;
  }
  if (trueValue === 0) return null;
  const abs = calculateAbsoluteError(trueValue, observedValue);
  if (abs == null) return null;
  const v = abs / Math.abs(trueValue);
  return Number.isFinite(v) ? v : null;
}

/** Percent error = relative × 100. Null if trueValue === 0. */
export function calculatePercentError(
  trueValue: number,
  observedValue: number,
): number | null {
  const relative = calculateRelativeError(trueValue, observedValue);
  if (relative == null) return null;
  const v = relative * 100;
  return Number.isFinite(v) ? v : null;
}

export function calculateAccuracyPercentage(
  percentError: number,
): number | null {
  if (!Number.isFinite(percentError)) return null;
  const v = 100 - percentError;
  return Number.isFinite(v) ? v : null;
}

export function buildPercentErrorResult(args: {
  trueValue: number;
  observedValue: number;
  precision: DecimalPrecision;
}): PercentErrorResult | null {
  const { trueValue, observedValue, precision } = args;
  const f = (n: number) => formatFixed(n, precision);
  // Relative needs more digits for display when tiny
  const fRel = (n: number) => formatFixed(n, Math.max(precision, 4) as DecimalPrecision);

  const absolute = calculateAbsoluteError(trueValue, observedValue);
  const relative = calculateRelativeError(trueValue, observedValue);
  const percent = calculatePercentError(trueValue, observedValue);
  const signed = calculateSignedError(trueValue, observedValue);
  if (absolute == null || relative == null || percent == null || signed == null) {
    return null;
  }
  const accuracy = calculateAccuracyPercentage(percent);
  if (accuracy == null) return null;

  return {
    percentError: percent,
    absoluteError: absolute,
    relativeError: relative,
    signedError: signed,
    accuracy,
    formattedPrimary: f(percent),
    formattedAbsolute: f(absolute),
    formattedRelative: fRel(relative),
    formattedSigned: f(signed),
    formattedAccuracy: f(accuracy),
    trueValue,
    observedValue,
    secondaryLines: [
      `True value: ${f(trueValue)}`,
      `Observed value: ${f(observedValue)}`,
      `Absolute error: ${f(absolute)}`,
      `Relative error: ${fRel(relative)}`,
      `Signed error (observed − true): ${f(signed)}`,
      `Complementary accuracy (100 − % error): ${f(accuracy)}%`,
    ],
    steps: [
      `Step 1: True value = ${f(trueValue)}`,
      `Step 2: Observed value = ${f(observedValue)}`,
      `Step 3: Absolute error = |${f(trueValue)} − ${f(observedValue)}| = ${f(absolute)}`,
      `Step 4: Relative error = ${f(absolute)} / |${f(trueValue)}| = ${fRel(relative)}`,
      `Step 5: Percent error = ${fRel(relative)} × 100 = ${f(percent)}%`,
    ],
    explanation: `Percent error between true ${f(trueValue)} and observed ${f(observedValue)} = ${f(percent)}%`,
  };
}

export function formatResultSummary(
  result: PercentErrorResult,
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
