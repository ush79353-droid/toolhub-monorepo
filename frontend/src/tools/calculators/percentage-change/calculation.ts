/**
 * Percentage Change — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ChangeDirection,
  type ChangeMode,
  type DecimalPrecision,
  type PercentageChangeResult,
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

export function calculateAbsoluteChange(
  original: number,
  next: number,
): number | null {
  if (!Number.isFinite(original) || !Number.isFinite(next)) return null;
  const v = next - original;
  return Number.isFinite(v) ? v : null;
}

/** (new − original) / original × 100 — undefined if original === 0 */
export function calculatePercentageChange(
  original: number,
  next: number,
): number | null {
  if (!Number.isFinite(original) || !Number.isFinite(next) || original === 0) {
    return null;
  }
  const v = ((next - original) / original) * 100;
  return Number.isFinite(v) ? v : null;
}

export function calculatePercentageIncrease(
  original: number,
  next: number,
): number | null {
  return calculatePercentageChange(original, next);
}

export function calculatePercentageDecrease(
  original: number,
  next: number,
): number | null {
  if (!Number.isFinite(original) || !Number.isFinite(next) || original === 0) {
    return null;
  }
  const v = ((original - next) / original) * 100;
  return Number.isFinite(v) ? v : null;
}

export function calculatePercentageDifference(
  a: number,
  b: number,
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  if (a === 0 && b === 0) return 0;
  const denom = (Math.abs(a) + Math.abs(b)) / 2;
  if (denom === 0) return null;
  const v = (Math.abs(a - b) / denom) * 100;
  return Number.isFinite(v) ? v : null;
}

export function calculateOriginalFromFinal(
  final: number,
  ratePercent: number,
  direction: ChangeDirection,
): number | null {
  if (!Number.isFinite(final) || !Number.isFinite(ratePercent)) return null;
  if (direction === 'increase') {
    if (ratePercent <= -100) return null;
    const denom = 1 + ratePercent / 100;
    if (denom === 0) return null;
    const v = final / denom;
    return Number.isFinite(v) ? v : null;
  }
  if (ratePercent >= 100) return null;
  const denom = 1 - ratePercent / 100;
  if (denom === 0) return null;
  const v = final / denom;
  return Number.isFinite(v) ? v : null;
}

export function calculateFinalAfterChange(
  original: number,
  ratePercent: number,
  direction: ChangeDirection,
): number | null {
  if (!Number.isFinite(original) || !Number.isFinite(ratePercent)) return null;
  if (direction === 'increase') {
    const v = original * (1 + ratePercent / 100);
    return Number.isFinite(v) ? v : null;
  }
  if (ratePercent >= 100) return null;
  const v = original * (1 - ratePercent / 100);
  return Number.isFinite(v) ? v : null;
}

function directionFromSigned(
  pct: number,
): 'increase' | 'decrease' | 'none' {
  if (pct > 0) return 'increase';
  if (pct < 0) return 'decrease';
  return 'none';
}

export function buildPercentageChangeResult(args: {
  mode: ChangeMode;
  a: number;
  b: number;
  direction: ChangeDirection;
  precision: DecimalPrecision;
}): PercentageChangeResult | null {
  const { mode, a, b, direction, precision } = args;
  const f = (n: number) => formatFixed(n, precision);

  switch (mode) {
    case 'change': {
      const primary = calculatePercentageChange(a, b);
      if (primary == null) return null;
      const abs = calculateAbsoluteChange(a, b);
      const dir = directionFromSigned(primary);
      const signed =
        primary > 0 ? `+${f(primary)}` : f(primary);
      return {
        mode,
        primary,
        formattedPrimary: signed,
        primarySuffix: '%',
        direction: dir,
        absoluteChange: abs,
        formattedAbsolute: abs == null ? null : f(abs),
        secondaryLines: [
          `Original: ${f(a)}`,
          `New: ${f(b)}`,
          abs == null ? '' : `Absolute change: ${f(abs)}`,
        ].filter(Boolean),
        steps: [
          `Step 1: Original V₁ = ${f(a)}, new V₂ = ${f(b)}`,
          `Step 2: (V₂ − V₁) / V₁ × 100`,
          `Step 3: (${f(b)} − ${f(a)}) / ${f(a)} × 100 = ${f(primary)}%`,
        ],
        explanation: `Percentage change from ${f(a)} to ${f(b)} = ${signed}%`,
      };
    }
    case 'increase': {
      const primary = calculatePercentageIncrease(a, b);
      if (primary == null) return null;
      const abs = calculateAbsoluteChange(a, b);
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        direction: primary >= 0 ? 'increase' : 'decrease',
        absoluteChange: abs,
        formattedAbsolute: abs == null ? null : f(abs),
        secondaryLines: [
          `Original: ${f(a)} → new: ${f(b)}`,
          abs == null ? '' : `Absolute change: ${f(abs)}`,
        ].filter(Boolean),
        steps: [
          `Step 1: Original = ${f(a)}, new = ${f(b)}`,
          `Step 2: (new − original) / original × 100`,
          `Step 3: Increase = ${f(primary)}%`,
        ],
        explanation: `Increase from ${f(a)} to ${f(b)} = ${f(primary)}%`,
      };
    }
    case 'decrease': {
      const primary = calculatePercentageDecrease(a, b);
      if (primary == null) return null;
      const abs = a - b;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        direction: 'decrease',
        absoluteChange: abs,
        formattedAbsolute: f(abs),
        secondaryLines: [
          `Original: ${f(a)} → new: ${f(b)}`,
          `Absolute decrease: ${f(abs)}`,
        ],
        steps: [
          `Step 1: Original = ${f(a)}, new = ${f(b)}`,
          `Step 2: (original − new) / original × 100`,
          `Step 3: Decrease = ${f(primary)}%`,
        ],
        explanation: `Decrease from ${f(a)} to ${f(b)} = ${f(primary)}%`,
      };
    }
    case 'difference': {
      const primary = calculatePercentageDifference(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        direction: 'n/a',
        absoluteChange: Math.abs(a - b),
        formattedAbsolute: f(Math.abs(a - b)),
        secondaryLines: [
          `Values: ${f(a)} and ${f(b)}`,
          `Absolute difference: ${f(Math.abs(a - b))}`,
        ],
        steps: [
          `Step 1: |A − B| = ${f(Math.abs(a - b))}`,
          `Step 2: Average of |A|,|B| = (${f(Math.abs(a))} + ${f(Math.abs(b))}) / 2`,
          `Step 3: Percentage difference = ${f(primary)}%`,
        ],
        explanation: `Percentage difference between ${f(a)} and ${f(b)} = ${f(primary)}%`,
      };
    }
    case 'reverse': {
      const primary = calculateOriginalFromFinal(a, b, direction);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        direction: 'n/a',
        absoluteChange: null,
        formattedAbsolute: null,
        secondaryLines: [
          `Final ${f(a)} after ${f(b)}% ${direction}`,
        ],
        steps: [
          `Step 1: Final = ${f(a)}, rate = ${f(b)}% (${direction})`,
          direction === 'increase'
            ? `Step 2: Original = final / (1 + r/100)`
            : `Step 2: Original = final / (1 − r/100)`,
          `Step 3: Original = ${f(primary)}`,
        ],
        explanation: `Original before ${f(b)}% ${direction} to ${f(a)} = ${f(primary)}`,
      };
    }
    case 'final': {
      const primary = calculateFinalAfterChange(a, b, direction);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        direction,
        absoluteChange: primary - a,
        formattedAbsolute: f(primary - a),
        secondaryLines: [
          `Original ${f(a)} with ${f(b)}% ${direction}`,
          `Absolute change: ${f(primary - a)}`,
        ],
        steps: [
          `Step 1: Original = ${f(a)}, rate = ${f(b)}% (${direction})`,
          direction === 'increase'
            ? `Step 2: Final = original × (1 + r/100)`
            : `Step 2: Final = original × (1 − r/100)`,
          `Step 3: Final = ${f(primary)}`,
        ],
        explanation: `Final after ${f(b)}% ${direction} from ${f(a)} = ${f(primary)}`,
      };
    }
    default:
      return null;
  }
}

export function formatResultSummary(
  result: PercentageChangeResult,
  pageUrl: string,
): string {
  return [
    `${result.formattedPrimary}${result.primarySuffix}`,
    result.direction !== 'n/a' ? `Direction: ${result.direction}` : '',
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
