/**
 * Percentage of a Percentage — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ChangeDirection,
  type DecimalPrecision,
  type PercentageOfPercentageResult,
  type PopMode,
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

/** P = (P1 × P2) / 100 */
export function calculatePercentageOfPercentage(
  p1: number,
  p2: number,
): number | null {
  if (!Number.isFinite(p1) || !Number.isFinite(p2)) return null;
  const v = (p1 * p2) / 100;
  return Number.isFinite(v) ? v : null;
}

export function calculateCumulativePercentage(
  p1: number,
  p2: number,
): number | null {
  return calculatePercentageOfPercentage(p1, p2);
}

/** Result = (P / 100) × V */
export function calculatePercentageOfValue(
  percent: number,
  value: number,
): number | null {
  if (!Number.isFinite(percent) || !Number.isFinite(value)) return null;
  const v = (percent / 100) * value;
  return Number.isFinite(v) ? v : null;
}

function factor(percent: number, dir: ChangeDirection): number | null {
  if (!Number.isFinite(percent)) return null;
  if (dir === 'increase') {
    if (percent <= -100) return null;
    return 1 + percent / 100;
  }
  if (percent >= 100) return null;
  return 1 - percent / 100;
}

/** Apply two successive % changes to a base value. */
export function calculateSuccessivePercentageChanges(
  value: number,
  p1: number,
  dir1: ChangeDirection,
  p2: number,
  dir2: ChangeDirection,
): { final: number; intermediate: number } | null {
  if (!Number.isFinite(value)) return null;
  const f1 = factor(p1, dir1);
  const f2 = factor(p2, dir2);
  if (f1 == null || f2 == null) return null;
  // ponytail: float noise on 1.1× chains; 1e12 snap is enough for display math
  const snap = (n: number) => Math.round(n * 1e12) / 1e12;
  const intermediate = snap(value * f1);
  const final = snap(intermediate * f2);
  if (!Number.isFinite(intermediate) || !Number.isFinite(final)) return null;
  return { final, intermediate };
}

export function calculateSuccessiveIncreases(
  value: number,
  p1: number,
  p2: number,
): number | null {
  const r = calculateSuccessivePercentageChanges(
    value,
    p1,
    'increase',
    p2,
    'increase',
  );
  return r?.final ?? null;
}

export function calculateSuccessiveDecreases(
  value: number,
  p1: number,
  p2: number,
): number | null {
  const r = calculateSuccessivePercentageChanges(
    value,
    p1,
    'decrease',
    p2,
    'decrease',
  );
  return r?.final ?? null;
}

export function buildPercentageOfPercentageResult(args: {
  mode: PopMode;
  precision: DecimalPrecision;
  p1?: number;
  p2?: number;
  percent?: number;
  value?: number;
  dir1?: ChangeDirection;
  dir2?: ChangeDirection;
}): PercentageOfPercentageResult | null {
  const { mode, precision } = args;
  const f = (n: number) => formatFixed(n, precision);

  switch (mode) {
    case 'of-percentage': {
      const p1 = args.p1;
      const p2 = args.p2;
      if (p1 == null || p2 == null) return null;
      const primary = calculatePercentageOfPercentage(p1, p2);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        secondaryLines: [
          `First percentage: ${f(p1)}%`,
          `Second percentage: ${f(p2)}%`,
          `Cumulative percentage: ${f(primary)}%`,
        ],
        steps: [
          `Step 1: Multiply. ${f(p1)} × ${f(p2)} = ${f(p1 * p2)}`,
          `Step 2: Divide by 100. ${f(p1 * p2)} / 100 = ${f(primary)}`,
          `Step 3: Result = ${f(primary)}%`,
        ],
        explanation: `${f(p1)}% of ${f(p2)}% = ${f(primary)}%`,
      };
    }
    case 'of-value': {
      const percent = args.percent;
      const value = args.value;
      if (percent == null || value == null) return null;
      const primary = calculatePercentageOfValue(percent, value);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        secondaryLines: [
          `Percentage: ${f(percent)}%`,
          `Original value: ${f(value)}`,
          `Amount: ${f(primary)}`,
        ],
        steps: [
          `Step 1: Result = (P / 100) × V`,
          `Step 2: (${f(percent)} / 100) × ${f(value)} = ${f(primary)}`,
        ],
        explanation: `${f(percent)}% of ${f(value)} = ${f(primary)}`,
      };
    }
    case 'successive': {
      const value = args.value;
      const p1 = args.p1;
      const p2 = args.p2;
      const dir1 = args.dir1 ?? 'increase';
      const dir2 = args.dir2 ?? 'increase';
      if (value == null || p1 == null || p2 == null) return null;
      const r = calculateSuccessivePercentageChanges(
        value,
        p1,
        dir1,
        p2,
        dir2,
      );
      if (!r) return null;
      const verb1 = dir1 === 'increase' ? 'increase' : 'decrease';
      const verb2 = dir2 === 'increase' ? 'increase' : 'decrease';
      const f1 =
        dir1 === 'increase' ? 1 + p1 / 100 : 1 - p1 / 100;
      const f2 =
        dir2 === 'increase' ? 1 + p2 / 100 : 1 - p2 / 100;
      const totalChange = ((r.final - value) / (value === 0 ? 1 : value)) * 100;
      return {
        mode,
        primary: r.final,
        formattedPrimary: f(r.final),
        primarySuffix: '',
        intermediate: r.intermediate,
        formattedIntermediate: f(r.intermediate),
        secondaryLines: [
          `Original: ${f(value)}`,
          `After first ${verb1} (${f(p1)}%): ${f(r.intermediate)}`,
          `Final after second ${verb2} (${f(p2)}%): ${f(r.final)}`,
          value === 0
            ? ''
            : `Net change vs original: ${f(totalChange)}%`,
        ].filter(Boolean),
        steps: [
          `Step 1: ${f(value)} × ${f(f1)} = ${f(r.intermediate)}`,
          `Step 2: ${f(r.intermediate)} × ${f(f2)} = ${f(r.final)}`,
        ],
        explanation: `Final value after successive ${verb1} then ${verb2} = ${f(r.final)}`,
      };
    }
    default:
      return null;
  }
}

export function formatResultSummary(
  result: PercentageOfPercentageResult,
  pageUrl: string,
): string {
  return [
    `${result.formattedPrimary}${result.primarySuffix}`,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
