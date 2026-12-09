/**
 * Relative Change — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ChangeDirection,
  type DecimalPrecision,
  type RelativeChangeResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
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
  initial: number,
  final: number,
): number | null {
  if (!Number.isFinite(initial) || !Number.isFinite(final)) return null;
  const v = final - initial;
  return Number.isFinite(v) ? v : null;
}

/** (final − initial) / |initial|. Null if initial === 0. */
export function calculateRelativeChange(
  initial: number,
  final: number,
): number | null {
  if (!Number.isFinite(initial) || !Number.isFinite(final) || initial === 0) {
    return null;
  }
  const v = (final - initial) / Math.abs(initial);
  return Number.isFinite(v) ? v : null;
}

export function calculateRelativeChangePercentage(
  initial: number,
  final: number,
): number | null {
  const rc = calculateRelativeChange(initial, final);
  if (rc == null) return null;
  const v = rc * 100;
  return Number.isFinite(v) ? v : null;
}

export function determineChangeDirection(
  relativeChange: number,
): ChangeDirection {
  if (relativeChange > 0) return 'increase';
  if (relativeChange < 0) return 'decrease';
  return 'none';
}

export function buildRelativeChangeResult(args: {
  initial: number;
  final: number;
  precision: DecimalPrecision;
}): RelativeChangeResult | null {
  const { initial, final, precision } = args;
  const f = (n: number) => formatFixed(n, precision);

  const relative = calculateRelativeChange(initial, final);
  const percent = calculateRelativeChangePercentage(initial, final);
  const absolute = calculateAbsoluteDifference(initial, final);
  if (relative == null || percent == null || absolute == null) return null;

  const direction = determineChangeDirection(relative);

  return {
    relativeChange: relative,
    relativeChangePercent: percent,
    absoluteDifference: absolute,
    direction,
    formattedRelative: f(relative),
    formattedPercent: f(percent),
    formattedAbsolute: f(absolute),
    initial,
    final,
    secondaryLines: [
      `Initial value: ${f(initial)}`,
      `Final value: ${f(final)}`,
      `Absolute difference: ${f(absolute)}`,
      `Relative change: ${f(relative)}`,
      `Relative change %: ${f(percent)}%`,
      `Direction: ${direction === 'none' ? 'no change' : direction}`,
    ],
    steps: [
      `Step 1: Difference = ${f(final)} − ${f(initial)} = ${f(absolute)}`,
      `Step 2: Relative change = ${f(absolute)} / |${f(initial)}| = ${f(relative)}`,
      `Step 3: Percentage = ${f(relative)} × 100 = ${f(percent)}%`,
    ],
    explanation:
      direction === 'none'
        ? `No change from ${f(initial)} to ${f(final)}`
        : direction === 'increase'
          ? `Relative increase of ${f(relative)} (${f(percent)}%) from ${f(initial)} to ${f(final)}`
          : `Relative decrease of ${f(Math.abs(relative))} (${f(percent)}%) from ${f(initial)} to ${f(final)}`,
  };
}

export function formatResultSummary(
  result: RelativeChangeResult,
  pageUrl: string,
): string {
  return [
    `Relative change: ${result.formattedRelative}`,
    `Relative change %: ${result.formattedPercent}%`,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
