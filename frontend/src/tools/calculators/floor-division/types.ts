/**
 * Floor Division Calculator — ⌊a / b⌋ with remainder (floor semantics).
 */

export const MODEL_NOTE =
  'Enter dividend a and divisor b (b ≠ 0). Floor division returns the greatest integer ≤ a/b — not truncation toward zero.';

export const DISCLAIMER =
  'Educational floor-division helper. Integer inputs use exact BigInt floor quotient and remainder. Decimals use scaled rational arithmetic. Languages differ on negative integer division.';

export const MAX_ABS_DIGITS = 18;
export const MAX_SCALE = 12;

export interface FloorDivisionInput {
  a: string;
  b: string;
}

export interface FloorDivisionResult {
  aFormatted: string;
  bFormatted: string;
  /** Exact floor quotient as decimal/integer string */
  quotientFormatted: string;
  remainderFormatted: string;
  ordinaryFormatted: string;
  truncFormatted: string;
  identityFormatted: string;
  usedIntegerPath: boolean;
  isExactDivision: boolean;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type FloorDivFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
};

export function createDefaultInput(): FloorDivisionInput {
  return { a: '33', b: '4' };
}

export function createBlankInput(): FloorDivisionInput {
  return { a: '', b: '' };
}
