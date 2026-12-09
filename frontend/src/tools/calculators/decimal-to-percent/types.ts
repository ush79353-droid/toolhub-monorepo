/**
 * Decimal to Percent Converter — decimal ↔ percentage.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4 | 6;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4, 6,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODEL_NOTE =
  'Percentage = decimal × 100. Reverse: decimal = percentage ÷ 100. Display rounding does not change the internal product.';

export const DISCLAIMER =
  'Educational converter only. Very large magnitudes use JavaScript number limits; results reject NaN and Infinity.';

export interface DecimalToPercentInput {
  decimal: string;
  precision: DecimalPrecision;
}

export interface PercentToDecimalInput {
  percentage: string;
  precision: DecimalPrecision;
}

export interface DecimalToPercentResult {
  decimal: number;
  formattedDecimal: string;
  percentage: number;
  formattedPercentage: string;
  steps: readonly string[];
  explanation: string;
}

export interface PercentToDecimalResult {
  percentage: number;
  formattedPercentage: string;
  decimal: number;
  formattedDecimal: string;
  steps: readonly string[];
  explanation: string;
}

export type DecimalFieldErrors = {
  decimal?: string;
  form?: string;
};

export type PercentFieldErrors = {
  percentage?: string;
  form?: string;
};

export function createDefaultDecimalInput(): DecimalToPercentInput {
  return { decimal: '0.75', precision: DEFAULT_PRECISION };
}

export function createBlankDecimalInput(
  precision: DecimalPrecision = DEFAULT_PRECISION,
): DecimalToPercentInput {
  return { decimal: '', precision };
}

export function createDefaultPercentInput(): PercentToDecimalInput {
  return { percentage: '75', precision: DEFAULT_PRECISION };
}

export function createBlankPercentInput(
  precision: DecimalPrecision = DEFAULT_PRECISION,
): PercentToDecimalInput {
  return { percentage: '', precision };
}
