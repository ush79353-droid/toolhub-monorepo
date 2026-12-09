/**
 * Decimal Calculator — arithmetic, round, convert, place value.
 */

export const MODEL_NOTE =
  'Decimal-safe arithmetic uses scaled integers so 0.1+0.2=0.3. Choose an operation, enter values, and optionally set display precision.';

export const DISCLAIMER =
  'Educational decimal helper. Intermediate math uses scaled integers where safe; repeating divisions are shown to a chosen precision.';

export type DecimalMode =
  | 'add'
  | 'subtract'
  | 'multiply'
  | 'divide'
  | 'compare'
  | 'round'
  | 'toFraction'
  | 'fromFraction'
  | 'toPercent'
  | 'fromPercent'
  | 'placeValue';

export const MODE_LABELS: Record<DecimalMode, string> = {
  add: 'Addition (+)',
  subtract: 'Subtraction (−)',
  multiply: 'Multiplication (×)',
  divide: 'Division (÷)',
  compare: 'Compare',
  round: 'Round',
  toFraction: 'Decimal → fraction',
  fromFraction: 'Fraction → decimal',
  toPercent: 'Decimal → percent',
  fromPercent: 'Percent → decimal',
  placeValue: 'Place values',
};

export interface DecimalInput {
  mode: DecimalMode;
  a: string;
  b: string;
  /** Rounding / display precision 0–10 */
  precision: string;
}

export interface PlaceDigit {
  digit: string;
  place: string;
}

export interface DecimalResult {
  mode: DecimalMode;
  a: number;
  b: number | null;
  value: number | null;
  formattedA: string;
  formattedB: string | null;
  formattedValue: string;
  primaryResult: string;
  compareLabel: string | null;
  fractionLabel: string | null;
  percentLabel: string | null;
  placeDigits: readonly PlaceDigit[];
  isRepeating: boolean;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type DecFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  precision?: string;
};

export function createDefaultInput(): DecimalInput {
  return { mode: 'add', a: '12.45', b: '3.25', precision: '2' };
}

export function createBlankInput(): DecimalInput {
  return { mode: 'add', a: '', b: '', precision: '2' };
}
