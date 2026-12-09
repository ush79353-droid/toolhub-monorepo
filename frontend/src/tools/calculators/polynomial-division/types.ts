/**
 * Polynomial Division Calculator — P(x) ÷ D(x).
 */

export type DivisionMethod = 'long' | 'synthetic';

export const METHOD_LABELS: Record<DivisionMethod, string> = {
  long: 'Polynomial long division',
  synthetic: 'Synthetic division',
};

export const MODEL_NOTE =
  'Enter dividend P(x) and divisor D(x) in standard form (e.g. 2x^3+3x^2-5x+6). Long division always works; synthetic division needs a linear divisor.';

export const DISCLAIMER =
  'Educational univariate polynomial division in x. Uses coefficient arithmetic with floating-point snap; not a full computer-algebra system.';

export interface PolynomialDivisionInput {
  dividend: string;
  divisor: string;
  method: DivisionMethod;
}

export interface LongDivisionStep {
  kind: 'divide' | 'multiply' | 'subtract' | 'bring-down' | 'done';
  detail: string;
}

export interface SyntheticDivisionTable {
  r: number;
  coeffs: readonly number[];
  multiplyRow: readonly (number | null)[];
  addRow: readonly number[];
}

export interface PolynomialDivisionResult {
  method: DivisionMethod;
  methodLabel: string;
  dividendFormatted: string;
  divisorFormatted: string;
  quotientFormatted: string;
  remainderFormatted: string;
  quotientCoeffs: readonly number[];
  remainderCoeffs: readonly number[];
  quotientDegree: number;
  remainderDegree: number;
  exact: boolean;
  expression: string;
  primaryResult: string;
  steps: readonly string[];
  longSteps: readonly LongDivisionStep[];
  synthetic: SyntheticDivisionTable | null;
  verified: boolean;
  verificationNote: string;
  secondaryLines: readonly string[];
  explanation: string;
  syntheticAvailable: boolean;
  syntheticBlockedReason: string | null;
}

export type PdFieldErrors = {
  form?: string;
  dividend?: string;
  divisor?: string;
  method?: string;
};

export function createDefaultInput(): PolynomialDivisionInput {
  return {
    dividend: '',
    divisor: '',
    method: 'long',
  };
}

export function createBlankInput(): PolynomialDivisionInput {
  return createDefaultInput();
}
