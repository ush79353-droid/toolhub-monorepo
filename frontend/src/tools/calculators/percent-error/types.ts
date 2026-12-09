/**
 * Percent Error Calculator — |TV−OV| / |TV| × 100.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODEL_NOTE =
  'Percent error = |true − observed| / |true| × 100. Conventional percent error is nonnegative.';

export const DISCLAIMER =
  'Percent error is undefined when the true value is zero. Do not confuse with percent difference (no designated true value).';

export interface PercentErrorInput {
  trueValue: string;
  observedValue: string;
  precision: DecimalPrecision;
}

export interface PercentErrorResult {
  percentError: number;
  absoluteError: number;
  relativeError: number;
  signedError: number;
  accuracy: number;
  formattedPrimary: string;
  formattedAbsolute: string;
  formattedRelative: string;
  formattedSigned: string;
  formattedAccuracy: string;
  trueValue: number;
  observedValue: number;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type PercentErrorFieldErrors = {
  form?: string;
  trueValue?: string;
  observedValue?: string;
};

export function createDefaultInput(): PercentErrorInput {
  return {
    trueValue: '343',
    observedValue: '329',
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankInput(): PercentErrorInput {
  return {
    trueValue: '',
    observedValue: '',
    precision: DEFAULT_PRECISION,
  };
}
