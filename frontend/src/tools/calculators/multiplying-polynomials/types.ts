/**
 * Multiplying Polynomials — coefficient arrays by ascending power.
 */

export const MAX_DEGREE = 10;

export const DEGREE_OPTIONS: readonly number[] = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
] as const;

export const DEGREE_LABELS: Readonly<Record<number, string>> = {
  0: 'Degree 0 — Constant',
  1: 'Degree 1 — Linear',
  2: 'Degree 2 — Quadratic',
  3: 'Degree 3 — Cubic',
  4: 'Degree 4 — Quartic',
  5: 'Degree 5 — Quintic',
  6: 'Degree 6 — Sixth degree',
  7: 'Degree 7 — Seventh degree',
  8: 'Degree 8 — Eighth degree',
  9: 'Degree 9 — Ninth degree',
  10: 'Degree 10 — Tenth degree',
};

export const MODEL_NOTE =
  'Choose each polynomial\'s degree (0–10), enter coefficients, and multiply. Empty fields count as 0. The product degree is at most deg(P₁) + deg(P₂).';

export const DISCLAIMER =
  'Educational algebra helper for polynomial multiplication. Expands via term-by-term products and combines like terms; not a full computer-algebra system.';

/** Coefficients as strings keyed by ascending power: [a0, a1, …, an]. */
export interface MultiplyingPolynomialsInput {
  degreeP1: number;
  degreeP2: number;
  coeffsP1: string[];
  coeffsP2: string[];
}

export interface ProductTerm {
  coeff: number;
  power: number;
  fromP1Power: number;
  fromP2Power: number;
  detail: string;
}

export interface MultiplyingPolynomialsResult {
  coeffs: readonly number[];
  degree: number;
  formatted: string;
  formattedP1: string;
  formattedP2: string;
  productDisplay: string;
  expandedBeforeCombine: string;
  expression: string;
  secondaryLines: readonly string[];
  steps: readonly string[];
  productTerms: readonly ProductTerm[];
  explanation: string;
}

export type MultiplyingPolynomialsFieldErrors = {
  form?: string;
  coeffsP1?: string;
  coeffsP2?: string;
};

function blankCoeffs(degree: number): string[] {
  return Array.from({ length: degree + 1 }, () => '');
}

export function createDefaultInput(): MultiplyingPolynomialsInput {
  return {
    degreeP1: 1,
    degreeP2: 1,
    coeffsP1: ['1', '2'],
    coeffsP2: ['3', '1'],
  };
}

export function createBlankInput(): MultiplyingPolynomialsInput {
  return {
    degreeP1: 1,
    degreeP2: 1,
    coeffsP1: blankCoeffs(1),
    coeffsP2: blankCoeffs(1),
  };
}

export function resizeCoeffs(coeffs: string[], degree: number): string[] {
  const next = coeffs.slice(0, degree + 1);
  while (next.length < degree + 1) next.push('');
  return next;
}
