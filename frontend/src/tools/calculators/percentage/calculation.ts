/**
 * Percentage Calculator — pure multi-mode engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalPrecision,
  type PercentageMode,
  type PercentageResult,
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

export function calculatePercentageOfNumber(
  percent: number,
  number: number,
): number | null {
  if (!Number.isFinite(percent) || !Number.isFinite(number)) return null;
  const v = (percent / 100) * number;
  return Number.isFinite(v) ? v : null;
}

export function calculatePercentageProportion(
  part: number,
  whole: number,
): number | null {
  if (!Number.isFinite(part) || !Number.isFinite(whole) || whole === 0) {
    return null;
  }
  const v = (part / whole) * 100;
  return Number.isFinite(v) ? v : null;
}

export function calculateOriginalValue(
  part: number,
  percent: number,
): number | null {
  if (!Number.isFinite(part) || !Number.isFinite(percent) || percent === 0) {
    return null;
  }
  const v = (part * 100) / percent;
  return Number.isFinite(v) ? v : null;
}

export function calculatePercentageIncrease(
  original: number,
  next: number,
): number | null {
  if (!Number.isFinite(original) || !Number.isFinite(next) || original === 0) {
    return null;
  }
  const v = ((next - original) / original) * 100;
  return Number.isFinite(v) ? v : null;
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

export function calculatePercentageChange(
  start: number,
  end: number,
): number | null {
  if (!Number.isFinite(start) || !Number.isFinite(end) || start === 0) {
    return null;
  }
  const v = ((end - start) / start) * 100;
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

export function calculatePercentagePoints(
  first: number,
  second: number,
): number | null {
  if (!Number.isFinite(first) || !Number.isFinite(second)) return null;
  const v = second - first;
  return Number.isFinite(v) ? v : null;
}

export function calculateDiscountedPrice(
  original: number,
  discountPercent: number,
): number | null {
  if (
    !Number.isFinite(original) ||
    !Number.isFinite(discountPercent) ||
    discountPercent >= 100
  ) {
    return null;
  }
  const v = original * (1 - discountPercent / 100);
  return Number.isFinite(v) ? v : null;
}

export function calculateOriginalPrice(
  discounted: number,
  discountPercent: number,
): number | null {
  if (
    !Number.isFinite(discounted) ||
    !Number.isFinite(discountPercent) ||
    discountPercent >= 100
  ) {
    return null;
  }
  const denom = 1 - discountPercent / 100;
  if (denom === 0) return null;
  const v = discounted / denom;
  return Number.isFinite(v) ? v : null;
}

export function calculateOriginalBeforeIncrease(
  final: number,
  increasePercent: number,
): number | null {
  if (
    !Number.isFinite(final) ||
    !Number.isFinite(increasePercent) ||
    increasePercent <= -100
  ) {
    return null;
  }
  const denom = 1 + increasePercent / 100;
  if (denom === 0) return null;
  const v = final / denom;
  return Number.isFinite(v) ? v : null;
}

export function calculateOriginalBeforeDecrease(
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

export function buildPercentageResult(args: {
  mode: PercentageMode;
  a: number;
  b: number;
  precision: DecimalPrecision;
}): PercentageResult | null {
  const { mode, a, b, precision } = args;
  const f = (n: number) => formatFixed(n, precision);

  switch (mode) {
    case 'of': {
      const primary = calculatePercentageOfNumber(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        secondaryLines: [`${f(a)}% of ${f(b)}`],
        steps: [
          `Step 1: Percentage X = ${f(a)}`,
          `Step 2: Convert to decimal: ${f(a)}/100 = ${f(a / 100)}`,
          `Step 3: Multiply: ${f(a / 100)} × ${f(b)} = ${f(primary)}`,
        ],
        explanation: `${f(a)}% of ${f(b)} = ${f(primary)}`,
      };
    }
    case 'proportion': {
      const primary = calculatePercentageProportion(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        secondaryLines: [`${f(a)} is ${f(primary)}% of ${f(b)}`],
        steps: [
          `Step 1: Part X = ${f(a)}, whole Y = ${f(b)}`,
          `Step 2: (${f(a)} / ${f(b)}) × 100`,
          `Step 3: Result = ${f(primary)}%`,
        ],
        explanation: `${f(a)} is ${f(primary)}% of ${f(b)}`,
      };
    }
    case 'reverse': {
      const primary = calculateOriginalValue(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        secondaryLines: [`${f(a)} is ${f(b)}% of ${f(primary)}`],
        steps: [
          `Step 1: Known value X = ${f(a)}, percent Y = ${f(b)}`,
          `Step 2: Original = (X × 100) / Y`,
          `Step 3: (${f(a)} × 100) / ${f(b)} = ${f(primary)}`,
        ],
        explanation: `${f(a)} is ${f(b)}% of ${f(primary)}`,
      };
    }
    case 'increase': {
      const primary = calculatePercentageIncrease(a, b);
      if (primary == null) return null;
      const abs = b - a;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        secondaryLines: [
          `Absolute increase: ${f(abs)}`,
          `Original ${f(a)} → new ${f(b)}`,
        ],
        steps: [
          `Step 1: Original = ${f(a)}, new = ${f(b)}`,
          `Step 2: (${f(b)} − ${f(a)}) / ${f(a)} × 100`,
          `Step 3: Percentage increase = ${f(primary)}%`,
        ],
        explanation: `Increase from ${f(a)} to ${f(b)} = ${f(primary)}%`,
        direction: primary >= 0 ? 'increase' : 'decrease',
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
        secondaryLines: [
          `Absolute decrease: ${f(abs)}`,
          `Original ${f(a)} → new ${f(b)}`,
        ],
        steps: [
          `Step 1: Original = ${f(a)}, new = ${f(b)}`,
          `Step 2: (${f(a)} − ${f(b)}) / ${f(a)} × 100`,
          `Step 3: Percentage decrease = ${f(primary)}%`,
        ],
        explanation: `Decrease from ${f(a)} to ${f(b)} = ${f(primary)}%`,
        direction: 'decrease',
      };
    }
    case 'change': {
      const primary = calculatePercentageChange(a, b);
      if (primary == null) return null;
      const direction =
        primary > 0 ? 'increase' : primary < 0 ? 'decrease' : 'none';
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '%',
        secondaryLines: [
          direction === 'increase'
            ? 'Direction: increase'
            : direction === 'decrease'
              ? 'Direction: decrease'
              : 'Direction: no change',
          `Start ${f(a)} → end ${f(b)}`,
        ],
        steps: [
          `Step 1: Start = ${f(a)}, end = ${f(b)}`,
          `Step 2: (${f(b)} − ${f(a)}) / ${f(a)} × 100`,
          `Step 3: Percentage change = ${f(primary)}%`,
        ],
        explanation: `Change from ${f(a)} to ${f(b)} = ${f(primary)}%`,
        direction,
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
        secondaryLines: [
          `Absolute difference: ${f(Math.abs(a - b))}`,
          `Values ${f(a)} and ${f(b)}`,
        ],
        steps: [
          `Step 1: |A − B| = |${f(a)} − ${f(b)}| = ${f(Math.abs(a - b))}`,
          `Step 2: Average of absolutes = (${f(Math.abs(a))} + ${f(Math.abs(b))}) / 2`,
          `Step 3: Percentage difference = ${f(primary)}%`,
        ],
        explanation: `Percentage difference between ${f(a)} and ${f(b)} = ${f(primary)}%`,
      };
    }
    case 'points': {
      const primary = calculatePercentagePoints(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: ' pp',
        secondaryLines: [`From ${f(a)}% to ${f(b)}%`],
        steps: [
          `Step 1: First % = ${f(a)}, second % = ${f(b)}`,
          `Step 2: Points = ${f(b)} − ${f(a)} = ${f(primary)}`,
          `Step 3: Change = ${f(primary)} percentage points`,
        ],
        explanation: `${f(a)}% to ${f(b)}% = ${f(primary)} percentage points`,
      };
    }
    case 'after-discount': {
      const primary = calculateDiscountedPrice(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        secondaryLines: [
          `You save: ${f(a - primary)}`,
          `Original ${f(a)} with ${f(b)}% off`,
        ],
        steps: [
          `Step 1: Original = ${f(a)}, discount = ${f(b)}%`,
          `Step 2: Final = original × (1 − discount/100)`,
          `Step 3: ${f(a)} × (1 − ${f(b)}/100) = ${f(primary)}`,
        ],
        explanation: `${f(a)} after ${f(b)}% discount = ${f(primary)}`,
      };
    }
    case 'before-discount': {
      const primary = calculateOriginalPrice(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        secondaryLines: [`Discounted ${f(a)} at ${f(b)}% off`],
        steps: [
          `Step 1: Discounted = ${f(a)}, discount = ${f(b)}%`,
          `Step 2: Original = discounted / (1 − discount/100)`,
          `Step 3: ${f(a)} / (1 − ${f(b)}/100) = ${f(primary)}`,
        ],
        explanation: `Original price for ${f(a)} after ${f(b)}% off = ${f(primary)}`,
      };
    }
    case 'reverse-increase': {
      const primary = calculateOriginalBeforeIncrease(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        secondaryLines: [`Final ${f(a)} after ${f(b)}% increase`],
        steps: [
          `Step 1: Final = ${f(a)}, increase = ${f(b)}%`,
          `Step 2: Original = final / (1 + r/100)`,
          `Step 3: ${f(a)} / (1 + ${f(b)}/100) = ${f(primary)}`,
        ],
        explanation: `Original before ${f(b)}% increase to ${f(a)} = ${f(primary)}`,
      };
    }
    case 'reverse-decrease': {
      const primary = calculateOriginalBeforeDecrease(a, b);
      if (primary == null) return null;
      return {
        mode,
        primary,
        formattedPrimary: f(primary),
        primarySuffix: '',
        secondaryLines: [`Final ${f(a)} after ${f(b)}% decrease`],
        steps: [
          `Step 1: Final = ${f(a)}, decrease = ${f(b)}%`,
          `Step 2: Original = final / (1 − r/100)`,
          `Step 3: ${f(a)} / (1 − ${f(b)}/100) = ${f(primary)}`,
        ],
        explanation: `Original before ${f(b)}% decrease to ${f(a)} = ${f(primary)}`,
      };
    }
    default:
      return null;
  }
}

export function formatResultSummary(
  result: PercentageResult,
  pageUrl: string,
): string {
  return [
    `${result.formattedPrimary}${result.primarySuffix}`,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
