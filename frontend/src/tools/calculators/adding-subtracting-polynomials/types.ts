/**
 * Adding and Subtracting Polynomials — coefficient arrays by ascending power.
 */

export type PolyOperation = 'add' | 'subtract';

export const MAX_DEGREE = 10;

export const DEGREE_OPTIONS: readonly number[] = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
] as const;

export const MODEL_NOTE =
  'Add or subtract by combining like terms (same power of x). Empty coefficients count as 0. Leading zeros are dropped from the result.';

export const DISCLAIMER =
  'Educational algebra helper for combining like terms. Not a full computer-algebra system.';

/** Coefficients as strings keyed by ascending power: [a0, a1, …, an]. */
export interface AddingSubtractingPolynomialsInput {
  operation: PolyOperation;
  degreeP: number;
  degreeQ: number;
  coeffsP: string[];
  coeffsQ: string[];
}

export interface AddingSubtractingPolynomialsResult {
  operation: PolyOperation;
  coeffs: readonly number[];
  degree: number;
  formatted: string;
  formattedP: string;
  formattedQ: string;
  expression: string;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type AddingSubtractingPolynomialsFieldErrors = {
  form?: string;
  coeffsP?: string;
  coeffsQ?: string;
};

function blankCoeffs(degree: number): string[] {
  return Array.from({ length: degree + 1 }, () => '');
}

export function createDefaultInput(): AddingSubtractingPolynomialsInput {
  return {
    operation: 'add',
    degreeP: 3,
    degreeQ: 3,
    coeffsP: blankCoeffs(3),
    coeffsQ: blankCoeffs(3),
  };
}

export function createBlankInput(): AddingSubtractingPolynomialsInput {
  return createDefaultInput();
}

export function resizeCoeffs(coeffs: string[], degree: number): string[] {
  const next = coeffs.slice(0, degree + 1);
  while (next.length < degree + 1) next.push('');
  return next;
}
