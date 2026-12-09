/**
 * Completing the Square Calculator — ax²+bx+c=0 via perfect-square steps.
 */

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4, 5, 6,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODEL_NOTE =
  'Rewrite ax²+bx+c=0 by completing the square: (x + b/(2a))² = D/(4a²). Roots follow from ±√. a ≠ 0.';

export const DISCLAIMER =
  'Educational algebra helper. Intermediate steps use exact fractions where practical; displayed decimals follow the precision setting.';

export interface CompletingTheSquareInput {
  a: string;
  b: string;
  c: string;
  complexMode: boolean;
  precision: DecimalPrecision;
}

export type RootKind = 'two-real' | 'repeated' | 'complex' | 'no-real';

export interface CompletingTheSquareResult {
  a: number;
  b: number;
  c: number;
  discriminant: number;
  kind: RootKind;
  h: number;
  k: number;
  equation: string;
  normalized: string;
  completedSquare: string;
  root1Exact: string;
  root2Exact: string | null;
  root1Approx: string;
  root2Approx: string | null;
  vertex: string;
  axis: string;
  vertexForm: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type CompletingTheSquareFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
};

export function createDefaultInput(): CompletingTheSquareInput {
  return {
    a: '1',
    b: '6',
    c: '7',
    complexMode: false,
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankInput(): CompletingTheSquareInput {
  return {
    a: '',
    b: '',
    c: '',
    complexMode: false,
    precision: DEFAULT_PRECISION,
  };
}
