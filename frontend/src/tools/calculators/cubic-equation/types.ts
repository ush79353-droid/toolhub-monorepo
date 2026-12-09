/**
 * Cubic Equation Calculator — ax³ + bx² + cx + d = 0.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4, 5, 6,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 6;

export const MODEL_NOTE =
  'Solve ax³ + bx² + cx + d = 0 (a ≠ 0). The engine depresses the cubic, uses the discriminant to classify roots, then applies the trigonometric identity or Cardano’s formula.';

export const DISCLAIMER =
  'Educational cubic solver. Floating-point arithmetic may leave tiny residuals; roots are verified by substitution. Displayed decimals follow the precision setting.';

export type CubicRootKind =
  | 'three-distinct-real'
  | 'multiple-real'
  | 'triple-real'
  | 'one-real-two-complex';

export interface CubicEquationInput {
  a: string;
  b: string;
  c: string;
  d: string;
  precision: DecimalPrecision;
}

export interface CubicRoot {
  re: number;
  im: number;
  formatted: string;
  isReal: boolean;
  residual: number;
}

export interface CubicEquationResult {
  a: number;
  b: number;
  c: number;
  d: number;
  equation: string;
  normalized: string;
  A: number;
  B: number;
  C: number;
  p: number;
  q: number;
  cardanoD: number;
  delta: number;
  kind: CubicRootKind;
  kindLabel: string;
  realCount: number;
  complexCount: number;
  distinctCount: number;
  roots: readonly CubicRoot[];
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type CubicEquationFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
  d?: string;
};

export function createDefaultInput(): CubicEquationInput {
  return {
    a: '1',
    b: '-6',
    c: '11',
    d: '-6',
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankInput(): CubicEquationInput {
  return {
    a: '',
    b: '',
    c: '',
    d: '',
    precision: DEFAULT_PRECISION,
  };
}
