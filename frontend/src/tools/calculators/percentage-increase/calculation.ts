/**
 * Percentage Increase — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalPrecision,
  type IncreaseMode,
  type PercentageIncreaseResult,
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

/** (final − initial) / initial × 100. Null if initial is 0. */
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

/** Conventional decrease when final ≤ initial and initial > 0. */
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

/** Signed percentage change (can be negative). */
export function calculatePercentageChange(
  initial: number,
  final: number,
): number | null {
  return calculatePercentageIncrease(initial, final);
}

export function calculateIncreaseAmount(
  initial: number,
  final: number,
): number | null {
  if (!Number.isFinite(initial) || !Number.isFinite(final)) return null;
  const v = final - initial;
  return Number.isFinite(v) ? v : null;
}

export function calculateFinalValueAfterIncrease(
  initial: number,
  increasePercent: number,
): number | null {
  if (!Number.isFinite(initial) || !Number.isFinite(increasePercent)) {
    return null;
  }
  if (increasePercent <= -100) return null;
  const v = initial * (1 + increasePercent / 100);
  return Number.isFinite(v) ? v : null;
}

export function calculateOriginalValueBeforeIncrease(
  final: number,
  increasePercent: number,
): number | null {
  if (!Number.isFinite(final) || !Number.isFinite(increasePercent)) {
    return null;
  }
  if (increasePercent <= -100) return null;
  const denom = 1 + increasePercent / 100;
  if (denom === 0) return null;
  const v = final / denom;
  return Number.isFinite(v) ? v : null;
}

export function buildPercentageIncreaseResult(args: {
  mode: IncreaseMode;
  a: number;
  b: number;
  precision: DecimalPrecision;
}): PercentageIncreaseResult | null {
  const { mode, a, b, precision } = args;
  const f = (n: number) => formatFixed(n, precision);

  switch (mode) {
    case 'increase': {
      if (a === 0) return null;
      if (b < a) {
        // Decreased — report decrease instead of fake increase
        const decrease = calculatePercentageDecrease(a, b);
        if (decrease == null) {
          // negative initial path: fall through to signed change messaging
          const change = calculatePercentageChange(a, b);
          if (change == null) return null;
          return {
            mode,
            primary: Math.abs(change),
            formattedPrimary: f(Math.abs(change)),
            primarySuffix: '%',
            status: 'decrease',
            signedDifference: b - a,
            absoluteIncrease: null,
            formattedSignedDiff: f(b - a),
            formattedAbsolute: null,
            secondaryLines: [
              `Initial: ${f(a)}`,
              `Final: ${f(b)}`,
              'Final is less than initial — this is a decrease, not an increase.',
            ],
            steps: [
              `Step 1: Final (${f(b)}) < initial (${f(a)})`,
              `Step 2: Percentage change = (${f(b)} − ${f(a)}) / ${f(a)} × 100`,
              `Step 3: Result = ${f(Math.abs(change))}% decrease`,
            ],
            explanation: `Value decreased by ${f(Math.abs(change))}% (not an increase).`,
          };
        }
        return {
          mode,
          primary: decrease,
          formattedPrimary: f(decrease),
          primarySuffix: '%',
          status: 'decrease',
          signedDifference: b - a,
          absoluteIncrease: null,
          formattedSignedDiff: f(b - a),
          formattedAbsolute: null,
          secondaryLines: [
            `Initial: ${f(a)}`,
            `Final: ${f(b)}`,
            'Final is less than initial — this is a decrease, not an increase.',
          ],
          steps: [
            `Step 1: Final (${f(b)}) < initial (${f(a)})`,
            `Step 2: Percentage decrease = (${f(a)} − ${f(b)}) / ${f(a)} × 100`,
            `Step 3: Result = ${f(decrease)}% decrease`,
          ],
          explanation: `Value decreased by ${f(decrease)}% (not an increase).`,
        };
      }
      const primary = calculatePercentageIncrease(a, b);
      if (primary == null) return null;
      const diff = calculateIncreaseAmount(a, b);
      const status = primary === 0 ? 'none' : 'increase';
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        status,
        signedDifference: diff,
        absoluteIncrease: diff,
        formattedSignedDiff: diff == null ? null : f(diff),
        formattedAbsolute: diff == null ? null : f(diff),
        secondaryLines: [
          `Initial: ${f(a)}`,
          `Final: ${f(b)}`,
          diff == null ? '' : `Difference: ${f(diff)}`,
        ].filter(Boolean),
        steps: [
          `Step 1: Subtract initial from final. ${f(b)} − ${f(a)} = ${f(b - a)}`,
          `Step 2: Divide by initial. ${f(b - a)} / ${f(a)} = ${f((b - a) / a)}`,
          `Step 3: Multiply by 100. ${f((b - a) / a)} × 100 = ${f(primary)}%`,
        ],
        explanation:
          status === 'none'
            ? `No change — ${f(a)} to ${f(b)} is a 0% increase.`
            : `Percentage increase from ${f(a)} to ${f(b)} = ${f(primary)}%`,
      };
    }
    case 'decrease': {
      if (!(a > 0)) return null;
      if (b > a) {
        const increase = calculatePercentageIncrease(a, b);
        if (increase == null) return null;
        return {
          mode,
          primary: increase,
          formattedPrimary: f(increase),
          primarySuffix: '%',
          status: 'increase',
          signedDifference: b - a,
          absoluteIncrease: b - a,
          formattedSignedDiff: f(b - a),
          formattedAbsolute: f(b - a),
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
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        status: primary === 0 ? 'none' : 'decrease',
        signedDifference: b - a,
        absoluteIncrease: null,
        formattedSignedDiff: f(b - a),
        formattedAbsolute: f(a - b),
        secondaryLines: [
          `Initial: ${f(a)}`,
          `Final: ${f(b)}`,
          `Decrease amount: ${f(a - b)}`,
        ],
        steps: [
          `Step 1: ${f(a)} − ${f(b)} = ${f(a - b)}`,
          `Step 2: ${f(a - b)} / ${f(a)} × 100 = ${f(primary)}%`,
        ],
        explanation: `Percentage decrease from ${f(a)} to ${f(b)} = ${f(primary)}%`,
      };
    }
    case 'change': {
      const primary = calculatePercentageChange(a, b);
      if (primary == null) return null;
      const status =
        primary > 0 ? 'increase' : primary < 0 ? 'decrease' : 'none';
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        status,
        signedDifference: b - a,
        absoluteIncrease: b - a,
        formattedSignedDiff: f(b - a),
        formattedAbsolute: f(Math.abs(b - a)),
        secondaryLines: [`Initial: ${f(a)}`, `Final: ${f(b)}`],
        steps: [
          `Step 1: (final − initial) / initial × 100`,
          `Step 2: (${f(b)} − ${f(a)}) / ${f(a)} × 100 = ${f(primary)}%`,
        ],
        explanation: `Percentage change from ${f(a)} to ${f(b)} = ${f(primary)}%`,
      };
    }
    case 'final-after': {
      const primary = calculateFinalValueAfterIncrease(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        status: 'result',
        signedDifference: primary - a,
        absoluteIncrease: primary - a,
        formattedSignedDiff: f(primary - a),
        formattedAbsolute: f(primary - a),
        secondaryLines: [`Initial ${f(a)} with ${f(b)}% increase`],
        steps: [
          `Step 1: Final = initial × (1 + r/100)`,
          `Step 2: ${f(a)} × (1 + ${f(b)}/100) = ${f(primary)}`,
        ],
        explanation: `Final after ${f(b)}% increase from ${f(a)} = ${f(primary)}`,
      };
    }
    case 'original-before': {
      const primary = calculateOriginalValueBeforeIncrease(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        status: 'result',
        signedDifference: a - primary,
        absoluteIncrease: a - primary,
        formattedSignedDiff: f(a - primary),
        formattedAbsolute: f(a - primary),
        secondaryLines: [`Final ${f(a)} after ${f(b)}% increase`],
        steps: [
          `Step 1: Initial = final / (1 + r/100)`,
          `Step 2: ${f(a)} / (1 + ${f(b)}/100) = ${f(primary)}`,
        ],
        explanation: `Original before ${f(b)}% increase to ${f(a)} = ${f(primary)}`,
      };
    }
    default:
      return null;
  }
}

export function formatResultSummary(
  result: PercentageIncreaseResult,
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
