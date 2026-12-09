/**
 * Expanded Form Calculator — place-value decomposition of numbers.
 */

export const MODEL_NOTE =
  'Enter a number to write it as a sum of place values. Zero digits are omitted from the sum but kept in the place-value table. Exponential form uses powers of ten.';

export const DISCLAIMER =
  'Educational place-value helper. Digits are read from the entered string (no float rounding). Negatives show a leading minus on the expansion.';

export const MAX_INT_DIGITS = 15;
export const MAX_FRAC_DIGITS = 12;

export type NumberKind = 'whole' | 'decimal';

export const KIND_LABELS: Record<NumberKind, string> = {
  whole: 'Whole number',
  decimal: 'Decimal number',
};

export interface ExpandedFormInput {
  kind: NumberKind;
  n: string;
}

export interface PlaceEntry {
  digit: number;
  placeName: string;
  exponent: number;
  valueLabel: string;
  calculation: string;
  nonzero: boolean;
}

export interface ExpandedFormResult {
  displayInput: string;
  wasNegative: boolean;
  kind: NumberKind;
  places: readonly PlaceEntry[];
  nonzeroPlaces: readonly PlaceEntry[];
  expandedSum: string;
  expandedMultiplication: string;
  expandedExponential: string;
  primaryResult: string;
  digitCount: number;
  nonzeroCount: number;
  verified: boolean;
  reconstructed: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type ExFieldErrors = {
  form?: string;
  n?: string;
};

export function createDefaultInput(): ExpandedFormInput {
  return { kind: 'whole', n: '4582' };
}

export function createBlankInput(): ExpandedFormInput {
  return { kind: 'whole', n: '' };
}
