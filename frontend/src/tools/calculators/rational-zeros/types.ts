/**
 * Rational Zeros Calculator — Rational Root Theorem.
 */

export const MIN_DEGREE = 2;
export const MAX_DEGREE = 10;

export const DEGREE_OPTIONS: readonly number[] = [
  2, 3, 4, 5, 6, 7, 8, 9, 10,
] as const;

export const MODEL_NOTE =
  'Enter coefficients for P(x) of degree 2–10. Possible rational zeros are ±(factors of a₀)/(factors of aₙ); each candidate is tested with P(r)=0.';

export const DISCLAIMER =
  'Educational Rational Root Theorem helper. Candidates require integer (or scaled decimal) coefficients. Irrational/complex roots are not listed as rational zeros.';

export interface RationalZerosInput {
  degree: number;
  /** Ascending [a0 … an] as strings. */
  coeffs: string[];
  showSynthetic: boolean;
  precision: number;
}

export interface CandidateTest {
  display: string;
  value: number;
  p: number;
  q: number;
  pr: number;
  isRoot: boolean;
}

export interface SyntheticStep {
  root: string;
  row: readonly number[];
  brought: readonly number[];
  remainder: number;
}

export interface RationalZerosResult {
  coeffs: readonly number[];
  integerCoeffs: readonly number[];
  scale: number;
  formattedP: string;
  leading: number;
  constant: number;
  zeroMultiplicity: number;
  factorP: readonly number[];
  factorQ: readonly number[];
  candidates: readonly string[];
  tests: readonly CandidateTest[];
  actualRoots: readonly string[];
  actualValues: readonly number[];
  multiplicities: readonly number[];
  factoredForm: string | null;
  remainingFormatted: string | null;
  syntheticSteps: readonly SyntheticStep[];
  identicallyZero: boolean;
  constantNonzero: boolean;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type RzFieldErrors = {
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

export function createDefaultInput(): RationalZerosInput {
  // x³ − 6x² + 11x − 6
  return {
    degree: 3,
    coeffs: ['-6', '11', '-6', '1'],
    showSynthetic: true,
    precision: 4,
  };
}

export function createBlankInput(): RationalZerosInput {
  return {
    degree: 3,
    coeffs: blankCoeffs(3),
    showSynthetic: true,
    precision: 4,
  };
}
