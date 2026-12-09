/**
 * Division Calculator — A ÷ B = C with quotient, remainder, long division.
 */

export const MODEL_NOTE =
  'Enter dividend A and divisor B (B ≠ 0). Modes cover standard/decimal quotients, integer quotient & remainder, and step-by-step long division.';

export const DISCLAIMER =
  'Educational division helper. Integer Q/R use truncating division (R = A − B·Q). Decimals use scaled-integer arithmetic; repeating quotients are shown to the chosen precision.';

export type DivisionMode = 'standard' | 'integer' | 'long' | 'decimal';

export const MODE_LABELS: Record<DivisionMode, string> = {
  standard: 'Standard division',
  integer: 'Integer ÷ remainder',
  long: 'Long division',
  decimal: 'Decimal division',
};

export interface LongDivisionStep {
  /** Partial dividend / current working value */
  bringDown: string;
  /** Digit placed in quotient */
  quotientDigit: string;
  /** Divisor × digit */
  product: string;
  /** After subtract */
  difference: string;
  note: string;
}

export interface DivisionInput {
  mode: DivisionMode;
  a: string;
  b: string;
  /** Display precision 0–12 for decimal/standard */
  precision: string;
}

export interface DivisionResult {
  mode: DivisionMode;
  a: number;
  b: number;
  formattedA: string;
  formattedB: string;
  /** Decimal / standard quotient */
  quotient: number;
  formattedQuotient: string;
  /** Truncating integer quotient (when defined) */
  integerQuotient: number | null;
  formattedIntegerQuotient: string | null;
  remainder: number | null;
  formattedRemainder: string | null;
  identityHolds: boolean | null;
  isExact: boolean;
  isRepeating: boolean;
  usedIntegerPath: boolean;
  longSteps: readonly LongDivisionStep[];
  longQuotientDigits: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type DivFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  precision?: string;
};

export function createDefaultInput(): DivisionInput {
  return { mode: 'standard', a: '17', b: '5', precision: '6' };
}

export function createBlankInput(): DivisionInput {
  return { mode: 'standard', a: '', b: '', precision: '6' };
}
