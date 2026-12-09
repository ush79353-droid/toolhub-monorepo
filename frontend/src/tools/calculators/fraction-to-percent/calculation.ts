/**
 * Fraction ↔ Percent — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalPrecision,
  type FractionToPercentResult,
  type PercentToFractionResult,
  type SimplifiedFraction,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_SCALE = 1_000_000_000;

export function parseNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

/** Euclidean GCD for non-negative integers. */
export function calculateGCD(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

/** Scale near-integer floats to an integer pair for GCD. */
export function toIntegerPair(
  numerator: number,
  denominator: number,
): { n: number; d: number } | null {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator)) return null;
  if (denominator === 0) return null;

  let n = numerator;
  let d = denominator;
  for (let i = 0; i < 9; i++) {
    const nr = Math.round(n);
    const dr = Math.round(d);
    if (Math.abs(n - nr) < 1e-9 && Math.abs(d - dr) < 1e-9) {
      if (dr === 0) return null;
      return { n: nr, d: dr };
    }
    n *= 10;
    d *= 10;
    if (Math.abs(n) > MAX_SCALE || Math.abs(d) > MAX_SCALE) break;
  }
  const nr = Math.round(n);
  const dr = Math.round(d);
  if (dr === 0) return null;
  return { n: nr, d: dr };
}

export function formatFractionLabel(n: number, d: number): string {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  if (Object.is(n, -0)) n = 0;
  return `${n}/${d}`;
}

export function simplifyFraction(
  numerator: number,
  denominator: number,
): SimplifiedFraction | null {
  const pair = toIntegerPair(numerator, denominator);
  if (!pair) return null;

  let { n, d } = pair;
  if (d === 0) return null;

  if (d < 0) {
    n = -n;
    d = -d;
  }

  if (n === 0) {
    return { numerator: 0, denominator: 1, label: '0/1' };
  }

  const g = calculateGCD(n, d) || 1;
  n = n / g;
  d = d / g;
  return { numerator: n, denominator: d, label: formatFractionLabel(n, d) };
}

export function fractionToDecimal(
  numerator: number,
  denominator: number,
): number | null {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator)) return null;
  if (denominator === 0) return null;
  const v = numerator / denominator;
  return Number.isFinite(v) ? v : null;
}

export function fractionToPercentage(
  numerator: number,
  denominator: number,
): number | null {
  const dec = fractionToDecimal(numerator, denominator);
  if (dec == null) return null;
  const pct = dec * 100;
  return Number.isFinite(pct) ? pct : null;
}

export function formatFixed(
  value: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** precision;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return rounded.toFixed(precision);
}

/** Strip trailing zeros for cleaner decimal display (keeps at least one digit after point when needed). */
export function formatDecimalDisplay(
  value: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(value)) return '';
  // Show enough fractional digits for repeating values without ugly tails.
  const trimmed = Number(value.toFixed(Math.max(precision, 6)));
  return String(trimmed === 0 ? 0 : trimmed);
}

export function percentageToFraction(
  percentage: number,
): { unsimplified: SimplifiedFraction; simplified: SimplifiedFraction; gcd: number } | null {
  if (!Number.isFinite(percentage)) return null;

  const pair = toIntegerPair(percentage, 100);
  if (!pair) return null;

  let { n, d } = pair;
  if (d < 0) {
    n = -n;
    d = -d;
  }

  const unsimplified: SimplifiedFraction = {
    numerator: n,
    denominator: d,
    label: formatFractionLabel(n, d),
  };

  if (n === 0) {
    const unsimplifiedZero: SimplifiedFraction = {
      numerator: 0,
      denominator: d || 100,
      label: formatFractionLabel(0, d || 100),
    };
    const zero = { numerator: 0, denominator: 1, label: '0/1' };
    return {
      unsimplified: unsimplifiedZero,
      simplified: zero,
      gcd: d || 100,
    };
  }

  const g = calculateGCD(n, d) || 1;
  const simplified = {
    numerator: n / g,
    denominator: d / g,
    label: formatFractionLabel(n / g, d / g),
  };
  return { unsimplified, simplified, gcd: g };
}

export function buildFractionToPercentResult(args: {
  numerator: number;
  denominator: number;
  precision: DecimalPrecision;
}): FractionToPercentResult | null {
  const { numerator, denominator, precision } = args;
  if (denominator === 0) return null;

  const percentage = fractionToPercentage(numerator, denominator);
  const decimal = fractionToDecimal(numerator, denominator);
  if (percentage == null || decimal == null) return null;

  const originalPair = toIntegerPair(numerator, denominator);
  const original: SimplifiedFraction = originalPair
    ? {
        numerator: originalPair.d < 0 ? -originalPair.n : originalPair.n,
        denominator: Math.abs(originalPair.d),
        label: formatFractionLabel(originalPair.n, originalPair.d),
      }
    : {
        numerator,
        denominator,
        label: `${numerator}/${denominator}`,
      };

  const simplified = simplifyFraction(numerator, denominator);
  if (!simplified) return null;

  const formattedPercentage = formatFixed(percentage, precision);
  const formattedDecimal = formatDecimalDisplay(decimal, precision);
  const steps = [
    `Step 1: Divide numerator by denominator. ${numerator} ÷ ${denominator} = ${formattedDecimal}`,
    `Step 2: Multiply the decimal by 100. ${formattedDecimal} × 100 = ${formattedPercentage}`,
    `Step 3: Final result = ${formattedPercentage}%`,
  ];

  return {
    percentage,
    formattedPercentage,
    decimal,
    formattedDecimal,
    original,
    simplified,
    steps,
    explanation: `(${numerator} / ${denominator}) × 100 = ${formattedPercentage}%`,
  };
}

export function buildPercentToFractionResult(args: {
  percentage: number;
  precision: DecimalPrecision;
}): PercentToFractionResult | null {
  const { percentage, precision } = args;
  const parts = percentageToFraction(percentage);
  if (!parts) return null;

  const decimal = percentage / 100;
  if (!Number.isFinite(decimal)) return null;

  const formattedPercentage = formatFixed(percentage, precision);
  const formattedDecimal = formatDecimalDisplay(decimal, precision);
  const { unsimplified, simplified, gcd } = parts;

  const steps = [
    `Step 1: Write the percentage over 100. ${percentage}% = ${unsimplified.label}`,
    `Step 2: Find the greatest common divisor. GCD(${Math.abs(unsimplified.numerator)}, ${unsimplified.denominator}) = ${gcd}`,
    `Step 3: Divide both terms by ${gcd}. ${unsimplified.numerator} ÷ ${gcd} = ${simplified.numerator}; ${unsimplified.denominator} ÷ ${gcd} = ${simplified.denominator}`,
    `Final result = ${simplified.label}`,
  ];

  return {
    percentage,
    formattedPercentage,
    decimal,
    formattedDecimal,
    unsimplified,
    simplified,
    gcd,
    steps,
    explanation: `${formattedPercentage}% = ${unsimplified.label} = ${simplified.label}`,
  };
}

export function formatFractionSummary(
  result: FractionToPercentResult,
  pageUrl: string,
): string {
  return [
    `Fraction to percentage: ${result.formattedPercentage}%`,
    `Original: ${result.original.label}`,
    `Simplified: ${result.simplified.label}`,
    `Decimal: ${result.formattedDecimal}`,
    result.explanation,
    ...result.steps,
    pageUrl,
  ].join('\n');
}

export function formatPercentSummary(
  result: PercentToFractionResult,
  pageUrl: string,
): string {
  return [
    `Percentage to fraction: ${result.simplified.label}`,
    `Unsimplified: ${result.unsimplified.label}`,
    `Decimal: ${result.formattedDecimal}`,
    result.explanation,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
