/**
 * Descartes' Rule of Signs — possible ± real root counts from sign changes.
 */

export const MAX_DEGREE = 10;

export const DEGREE_OPTIONS: readonly number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
] as const;

export const MODEL_NOTE =
  'Descartes’ Rule of Signs counts sign changes in P(x) and P(−x) to list possible numbers of positive and negative real roots (or less by a positive even integer). It does not find exact roots.';

export const DISCLAIMER =
  'Educational helper. Possible root counts are not guaranteed exact counts. Zero roots are reported by multiplicity separately from ± roots.';

/** Ascending coefficients [a₀, a₁, …, aₙ]. */
export interface DescartesRuleOfSignsInput {
  degree: number;
  coeffs: string[];
}

export interface RootCombination {
  positive: number;
  negative: number;
  zero: number;
  totalReal: number;
}

export interface DescartesRuleOfSignsResult {
  degree: number;
  coeffs: readonly number[];
  formattedP: string;
  formattedNegP: string;
  negCoeffs: readonly number[];
  positiveSignChanges: number;
  negativeSignChanges: number;
  possiblePositive: readonly number[];
  possibleNegative: readonly number[];
  zeroMultiplicity: number;
  combinations: readonly RootCombination[];
  maxPositive: number;
  maxNegative: number;
  maxReal: number;
  minNonReal: number;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type DescartesRuleOfSignsFieldErrors = {
  form?: string;
  coeffs?: string;
  leading?: string;
};

function blankCoeffs(degree: number): string[] {
  return Array.from({ length: degree + 1 }, () => '');
}

export function resizeCoeffs(coeffs: string[], degree: number): string[] {
  const next = coeffs.slice(0, degree + 1);
  while (next.length < degree + 1) next.push('');
  return next;
}

export function createDefaultInput(): DescartesRuleOfSignsInput {
  // x³ − 6x² + 11x − 6
  return {
    degree: 3,
    coeffs: ['-6', '11', '-6', '1'],
  };
}

export function createBlankInput(): DescartesRuleOfSignsInput {
  return {
    degree: 3,
    coeffs: blankCoeffs(3),
  };
}
