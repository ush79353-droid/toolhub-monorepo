/**
 * Fraction to Percent Calculator — bidirectional conversion.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODEL_NOTE =
  'Percentage = (numerator ÷ denominator) × 100. Reverse: write the percent over 100 and simplify with the GCD.';

export const DISCLAIMER =
  'Educational conversion only. Displayed percentages round to the selected precision; internal math keeps full floating precision before display.';

export interface FractionToPercentInput {
  numerator: string;
  denominator: string;
  precision: DecimalPrecision;
}

export interface PercentToFractionInput {
  percentage: string;
  precision: DecimalPrecision;
}

export interface SimplifiedFraction {
  numerator: number;
  denominator: number;
  label: string;
}

export interface FractionToPercentResult {
  percentage: number;
  formattedPercentage: string;
  decimal: number;
  formattedDecimal: string;
  original: SimplifiedFraction;
  simplified: SimplifiedFraction;
  steps: readonly string[];
  explanation: string;
}

export interface PercentToFractionResult {
  percentage: number;
  formattedPercentage: string;
  decimal: number;
  formattedDecimal: string;
  unsimplified: SimplifiedFraction;
  simplified: SimplifiedFraction;
  gcd: number;
  steps: readonly string[];
  explanation: string;
}

export type FractionFieldErrors = {
  numerator?: string;
  denominator?: string;
  form?: string;
};

export type PercentFieldErrors = {
  percentage?: string;
  form?: string;
};

export function createDefaultFractionInput(): FractionToPercentInput {
  return {
    numerator: '3',
    denominator: '4',
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankFractionInput(
  precision: DecimalPrecision = DEFAULT_PRECISION,
): FractionToPercentInput {
  return { numerator: '', denominator: '', precision };
}

export function createDefaultPercentInput(): PercentToFractionInput {
  return {
    percentage: '75',
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankPercentInput(
  precision: DecimalPrecision = DEFAULT_PRECISION,
): PercentToFractionInput {
  return { percentage: '', precision };
}
