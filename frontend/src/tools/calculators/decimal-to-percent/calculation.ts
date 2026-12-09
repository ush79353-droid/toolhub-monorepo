/**
 * Decimal ↔ Percent — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalPrecision,
  type DecimalToPercentResult,
  type PercentToDecimalResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

/** Accept plain decimals and simple scientific notation (e.g. 1e-3). */
export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function decimalToPercentage(decimal: number): number | null {
  if (!Number.isFinite(decimal)) return null;
  const pct = decimal * 100;
  return Number.isFinite(pct) ? pct : null;
}

export function percentageToDecimal(percentage: number): number | null {
  if (!Number.isFinite(percentage)) return null;
  const d = percentage / 100;
  return Number.isFinite(d) ? d : null;
}

export function formatFixed(
  value: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** precision;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  // Avoid "-0.00"
  const normalized = Object.is(rounded, -0) ? 0 : rounded;
  return normalized.toFixed(precision);
}

/** Compact display that drops useless trailing zeros after the fixed round. */
export function formatCompact(
  value: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(value)) return '';
  const fixed = formatFixed(value, precision);
  if (!fixed.includes('.')) return fixed;
  return fixed.replace(/\.?0+$/, '') || '0';
}

export function buildDecimalToPercentResult(args: {
  decimal: number;
  precision: DecimalPrecision;
}): DecimalToPercentResult | null {
  const { decimal, precision } = args;
  const percentage = decimalToPercentage(decimal);
  if (percentage == null) return null;

  const formattedPercentage = formatFixed(percentage, precision);
  const displayDigits = (precision >= 4 ? precision : 4) as DecimalPrecision;
  const formattedDecimal = formatCompact(decimal, displayDigits);
  const steps = [
    `Step 1: Take the decimal value. ${formattedDecimal}`,
    `Step 2: Multiply it by 100. ${formattedDecimal} × 100 = ${formattedPercentage}`,
    `Step 3: Add the percentage symbol. Final result = ${formattedPercentage}%`,
  ];

  return {
    decimal,
    formattedDecimal,
    percentage,
    formattedPercentage,
    steps,
    explanation: `${formattedDecimal} × 100 = ${formattedPercentage}%`,
  };
}

export function buildPercentToDecimalResult(args: {
  percentage: number;
  precision: DecimalPrecision;
}): PercentToDecimalResult | null {
  const { percentage, precision } = args;
  const decimal = percentageToDecimal(percentage);
  if (decimal == null) return null;

  const formattedPercentage = formatFixed(percentage, precision);
  const displayDigits = (precision >= 4 ? precision : 4) as DecimalPrecision;
  const formattedDecimal = formatCompact(decimal, displayDigits);
  const steps = [
    `Step 1: Take the percentage value. ${formattedPercentage}%`,
    `Step 2: Divide by 100. ${formattedPercentage} ÷ 100 = ${formattedDecimal}`,
    `Final result = ${formattedDecimal}`,
  ];

  return {
    percentage,
    formattedPercentage,
    decimal,
    formattedDecimal,
    steps,
    explanation: `${formattedPercentage}% ÷ 100 = ${formattedDecimal}`,
  };
}

export function formatDecimalSummary(
  result: DecimalToPercentResult,
  pageUrl: string,
): string {
  return [
    `Decimal to percent: ${result.formattedPercentage}%`,
    `Decimal: ${result.formattedDecimal}`,
    result.explanation,
    ...result.steps,
    pageUrl,
  ].join('\n');
}

export function formatPercentSummary(
  result: PercentToDecimalResult,
  pageUrl: string,
): string {
  return [
    `Percent to decimal: ${result.formattedDecimal}`,
    `Percentage: ${result.formattedPercentage}%`,
    result.explanation,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
