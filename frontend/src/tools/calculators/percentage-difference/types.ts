/**
 * Percentage Difference Calculator — |A−B| / avg(|A|,|B|) × 100.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODEL_NOTE =
  'Percentage difference = |A − B| ÷ ((|A| + |B|) / 2) × 100. Neither value is treated as the original base.';

export const DISCLAIMER =
  'Do not confuse with percentage change (which uses an original value as the denominator). Both zeros → undefined.';

export interface PercentageDifferenceInput {
  first: string;
  second: string;
  precision: DecimalPrecision;
}

export interface PercentageDifferenceResult {
  percentageDifference: number;
  absoluteDifference: number;
  averageMagnitude: number;
  formattedPrimary: string;
  formattedAbsolute: string;
  formattedAverage: string;
  first: number;
  second: number;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type PercentageDifferenceFieldErrors = {
  form?: string;
  first?: string;
  second?: string;
};

export function createDefaultInput(): PercentageDifferenceInput {
  return {
    first: '80',
    second: '100',
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankInput(): PercentageDifferenceInput {
  return {
    first: '',
    second: '',
    precision: DEFAULT_PRECISION,
  };
}
