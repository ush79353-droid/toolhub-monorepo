/**
 * System of Equations Calculator — 2×2 and 3×3 linear systems.
 */

export const MODEL_NOTE =
  'Enter coefficients for a 2×2 or 3×3 linear system. Choose automatic, substitution, elimination, matrix, or Gaussian elimination.';

export const DISCLAIMER =
  'Educational linear-system helper. Classification uses determinants (2×2) or matrix rank (3×3). Display rounding does not change internal solves.';

export type SystemSize = 2 | 3;
export type SolveMethod =
  | 'auto'
  | 'substitution'
  | 'elimination'
  | 'matrix'
  | 'gaussian';

export const METHOD_LABELS: Record<SolveMethod, string> = {
  auto: 'Automatic method',
  substitution: 'Substitution method',
  elimination: 'Elimination method',
  matrix: 'Matrix method',
  gaussian: 'Gaussian elimination',
};

export type SolutionKind = 'unique' | 'infinite' | 'none';

/** Flattened coeffs: 2×2 → 6 values; 3×3 → 12 values (row-major with RHS). */
export interface SystemOfEquationsInput {
  size: SystemSize;
  method: SolveMethod;
  precision: number;
  /** Row-major [a1,b1,c1, a2,b2,c2] or [a1,b1,c1,d1, …]. */
  coeffs: string[];
}

export interface LineGraphData {
  kind: 'slope' | 'vertical' | 'horizontal' | 'invalid';
  m?: number;
  intercept?: number;
  xConst?: number;
  label: string;
}

export interface SystemOfEquationsResult {
  size: SystemSize;
  methodRequested: SolveMethod;
  methodUsed: SolveMethod;
  methodLabel: string;
  equations: readonly string[];
  kind: SolutionKind;
  kindLabel: string;
  values: readonly (number | null)[];
  formattedValues: readonly (string | null)[];
  variableNames: readonly string[];
  determinant: number | null;
  rankA: number | null;
  rankAug: number | null;
  precision: number;
  primaryResult: string;
  verification: string | null;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  line1: LineGraphData | null;
  line2: LineGraphData | null;
}

export type SoeFieldErrors = {
  form?: string;
  coeffs?: string;
};

export function coeffCount(size: SystemSize): number {
  return size === 2 ? 6 : 12;
}

export function blankCoeffs(size: SystemSize): string[] {
  return Array.from({ length: coeffCount(size) }, () => '');
}

export function createDefaultInput(): SystemOfEquationsInput {
  return {
    size: 2,
    method: 'auto',
    precision: 4,
    coeffs: ['2', '3', '13', '1', '-1', '1'],
  };
}

export function createBlankInput(): SystemOfEquationsInput {
  return {
    size: 2,
    method: 'auto',
    precision: 4,
    coeffs: blankCoeffs(2),
  };
}

export function resizeCoeffs(
  coeffs: string[],
  size: SystemSize,
): string[] {
  const n = coeffCount(size);
  const next = coeffs.slice(0, n);
  while (next.length < n) next.push('');
  return next;
}
