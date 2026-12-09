/**
 * Percentage Decrease — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalPrecision,
  type DecreaseMode,
  type PercentageDecreaseResult,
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

/** Requires positive initial; final ≤ initial for a true decrease. */
export function calculatePercentageDecrease(
  initial: number,
  final: number,
): number | null {
  if (!Number.isFinite(initial) || !Number.isFinite(final) || !(initial > 0)) {
    return null;
  }
  if (final > initial) return null;
  const v = ((initial - final) / initial) * 100;
  return Number.isFinite(v) ? v : null;
}

export function calculatePercentageIncrease(
  initial: number,
  final: number,
): number | null {
  if (!Number.isFinite(initial) || !Number.isFinite(final) || initial === 0) {
    return null;
  }
  const v = ((final - initial) / initial) * 100;
  return Number.isFinite(v) ? v : null;
}

export function calculateAbsoluteDecrease(
  initial: number,
  final: number,
): number | null {
  if (!Number.isFinite(initial) || !Number.isFinite(final)) return null;
  const v = initial - final;
  return Number.isFinite(v) ? v : null;
}

export function calculateSignedDifference(
  initial: number,
  final: number,
): number | null {
  if (!Number.isFinite(initial) || !Number.isFinite(final)) return null;
  const v = final - initial;
  return Number.isFinite(v) ? v : null;
}

export function calculateRemainingPercentage(
  decreasePercent: number,
): number | null {
  if (!Number.isFinite(decreasePercent)) return null;
  const v = 100 - decreasePercent;
  return Number.isFinite(v) ? v : null;
}

export function calculateFinalValueAfterDecrease(
  initial: number,
  decreasePercent: number,
): number | null {
  if (
    !Number.isFinite(initial) ||
    !Number.isFinite(decreasePercent) ||
    decreasePercent >= 100
  ) {
    return null;
  }
  const v = initial * (1 - decreasePercent / 100);
  return Number.isFinite(v) ? v : null;
}

export function calculateOriginalValueBeforeDecrease(
  final: number,
  decreasePercent: number,
): number | null {
  if (
    !Number.isFinite(final) ||
    !Number.isFinite(decreasePercent) ||
    decreasePercent >= 100
  ) {
    return null;
  }
  const denom = 1 - decreasePercent / 100;
  if (denom === 0) return null;
  const v = final / denom;
  return Number.isFinite(v) ? v : null;
}

export function buildPercentageDecreaseResult(args: {
  mode: DecreaseMode;
  a: number;
  b: number;
  precision: DecimalPrecision;
}): PercentageDecreaseResult | null {
  const { mode, a, b, precision } = args;
  const f = (n: number) => formatFixed(n, precision);

  switch (mode) {
    case 'decrease': {
      if (!(a > 0)) return null;
      if (b > a) {
        // Increased — report increase instead of fake decrease
        const increase = calculatePercentageIncrease(a, b);
        if (increase == null) return null;
        const signed = calculateSignedDifference(a, b);
        return {
          mode,
          primary: increase,
          formattedPrimary: f(increase),
          primarySuffix: '%',
          status: 'increase',
          signedDifference: signed,
          absoluteDecrease: null,
          remainingPercent: null,
          formattedSignedDiff: signed == null ? null : f(signed),
          formattedAbsolute: null,
          formattedRemaining: null,
          secondaryLines: [
            `Initial: ${f(a)}`,
            `Final: ${f(b)}`,
            'Final is greater than initial — this is an increase, not a decrease.',
          ],
          steps: [
            `Step 1: Final (${f(b)}) > initial (${f(a)})`,
            `Step 2: Percentage increase = (${f(b)} − ${f(a)}) / ${f(a)} × 100`,
            `Step 3: Result = ${f(increase)}% increase`,
          ],
          explanation: `Value increased by ${f(increase)}% (not a decrease).`,
        };
      }
      const primary = calculatePercentageDecrease(a, b);
      if (primary == null) return null;
      const abs = calculateAbsoluteDecrease(a, b);
      const signed = calculateSignedDifference(a, b);
      const remaining = calculateRemainingPercentage(primary);
      const status = primary === 0 ? 'none' : 'decrease';
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        status,
        signedDifference: signed,
        absoluteDecrease: abs,
        remainingPercent: remaining,
        formattedSignedDiff: signed == null ? null : f(signed),
        formattedAbsolute: abs == null ? null : f(abs),
        formattedRemaining: remaining == null ? null : f(remaining),
        secondaryLines: [
          `Initial: ${f(a)}`,
          `Final: ${f(b)}`,
          abs == null ? '' : `Decrease amount: ${f(abs)}`,
          remaining == null ? '' : `Remaining: ${f(remaining)}% of original`,
        ].filter(Boolean),
        steps: [
          `Step 1: Subtract final from initial. ${f(a)} − ${f(b)} = ${f(a - b)}`,
          `Step 2: Divide by initial. ${f(a - b)} / ${f(a)} = ${f((a - b) / a)}`,
          `Step 3: Multiply by 100. ${f((a - b) / a)} × 100 = ${f(primary)}%`,
        ],
        explanation:
          status === 'none'
            ? `No change — ${f(a)} to ${f(b)} is a 0% decrease.`
            : `Percentage decrease from ${f(a)} to ${f(b)} = ${f(primary)}%`,
      };
    }
    case 'increase': {
      const primary = calculatePercentageIncrease(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        status: primary > 0 ? 'increase' : primary < 0 ? 'decrease' : 'none',
        signedDifference: b - a,
        absoluteDecrease: null,
        remainingPercent: null,
        formattedSignedDiff: f(b - a),
        formattedAbsolute: null,
        formattedRemaining: null,
        secondaryLines: [`Initial: ${f(a)}`, `Final: ${f(b)}`],
        steps: [
          `Step 1: (final − initial) / initial × 100`,
          `Step 2: (${f(b)} − ${f(a)}) / ${f(a)} × 100 = ${f(primary)}%`,
        ],
        explanation: `Percentage increase from ${f(a)} to ${f(b)} = ${f(primary)}%`,
      };
    }
    case 'final-after': {
      const primary = calculateFinalValueAfterDecrease(a, b);
      if (primary == null) return null;
      const remaining = calculateRemainingPercentage(b);
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        status: 'result',
        signedDifference: primary - a,
        absoluteDecrease: a - primary,
        remainingPercent: remaining,
        formattedSignedDiff: f(primary - a),
        formattedAbsolute: f(a - primary),
        formattedRemaining: remaining == null ? null : f(remaining),
        secondaryLines: [
          `Initial ${f(a)} with ${f(b)}% decrease`,
          remaining == null ? '' : `Remaining share: ${f(remaining)}%`,
        ].filter(Boolean),
        steps: [
          `Step 1: Final = initial × (1 − r/100)`,
          `Step 2: ${f(a)} × (1 − ${f(b)}/100) = ${f(primary)}`,
        ],
        explanation: `Final after ${f(b)}% decrease from ${f(a)} = ${f(primary)}`,
      };
    }
    case 'original-before': {
      const primary = calculateOriginalValueBeforeDecrease(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        status: 'result',
        signedDifference: null,
        absoluteDecrease: primary - a,
        remainingPercent: calculateRemainingPercentage(b),
        formattedSignedDiff: null,
        formattedAbsolute: f(primary - a),
        formattedRemaining: formatFixed(100 - b, precision),
        secondaryLines: [`Final ${f(a)} after ${f(b)}% decrease`],
        steps: [
          `Step 1: Initial = final / (1 − r/100)`,
          `Step 2: ${f(a)} / (1 − ${f(b)}/100) = ${f(primary)}`,
        ],
        explanation: `Original before ${f(b)}% decrease to ${f(a)} = ${f(primary)}`,
      };
    }
    default:
      return null;
  }
}

export function formatResultSummary(
  result: PercentageDecreaseResult,
  pageUrl: string,
): string {
  return [
    `${result.formattedPrimary}${result.primarySuffix}`,
    result.status !== 'result' ? `Status: ${result.status}` : '',
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
