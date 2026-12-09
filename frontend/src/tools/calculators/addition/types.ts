/**
 * Addition Calculator — A + B = C.
 */

export const MODEL_NOTE =
  'Enter two numbers (integers, decimals, or negatives). The sum C = A + B updates automatically.';

export const DISCLAIMER =
  'Educational addition helper. Decimal sums use scaled integer arithmetic to avoid common floating-point display errors.';

export interface AdditionInput {
  a: string;
  b: string;
}

export interface AdditionResult {
  a: number;
  b: number;
  sum: number;
  formattedA: string;
  formattedB: string;
  formattedSum: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type AddFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
};

export function createDefaultInput(): AdditionInput {
  return { a: '25', b: '15' };
}

export function createBlankInput(): AdditionInput {
  return { a: '', b: '' };
}
