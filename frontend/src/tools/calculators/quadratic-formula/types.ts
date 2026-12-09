/**
 * Quadratic Formula Calculator — standard / vertex / factored forms.
 */

export type EquationFormat = 'standard' | 'vertex' | 'factored';

export const FORMAT_LABELS: Record<EquationFormat, string> = {
  standard: 'Standard form · ax² + bx + c = 0',
  vertex: 'Vertex form · a(x − h)² + k = 0',
  factored: 'Factored form · a(x − r₁)(x − r₂) = 0',
};

export const MODEL_NOTE =
  'Choose a format, enter coefficients, and solve with x = (−b ± √Δ)/(2a). Optional decimals approximate exact radical answers.';

export const DISCLAIMER =
  'Educational quadratic solver. Exact answers prefer simplified radicals/fractions when Δ is a perfect square or square-free integer; otherwise decimals are shown.';

export type RootNature = 'two-distinct-real' | 'repeated-real' | 'complex';

export interface QuadraticFormulaInput {
  format: EquationFormat;
  // standard
  a: string;
  b: string;
  c: string;
  // vertex
  va: string;
  h: string;
  k: string;
  // factored
  fa: string;
  r1: string;
  r2: string;
  approximate: boolean;
  precision: number;
}

export interface QuadraticFormulaResult {
  format: EquationFormat;
  a: number;
  b: number;
  c: number;
  equation: string;
  discriminant: number;
  nature: RootNature;
  natureLabel: string;
  root1Exact: string;
  root2Exact: string;
  root1Approx: string;
  root2Approx: string;
  root1Display: string;
  root2Display: string;
  repeated: boolean;
  vertexH: number;
  vertexK: number;
  vertexFormatted: string;
  axisFormatted: string;
  yIntercept: string;
  standardForm: string;
  vertexForm: string;
  factoredForm: string | null;
  viewXMin: number;
  viewXMax: number;
  viewYMin: number;
  viewYMax: number;
  realRoots: readonly number[];
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  verified: boolean;
}

export type QfFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
  va?: string;
  h?: string;
  k?: string;
  fa?: string;
  r1?: string;
  r2?: string;
};

export function createDefaultInput(): QuadraticFormulaInput {
  return {
    format: 'standard',
    a: '',
    b: '',
    c: '',
    va: '',
    h: '',
    k: '',
    fa: '',
    r1: '',
    r2: '',
    approximate: false,
    precision: 4,
  };
}

export function createBlankInput(): QuadraticFormulaInput {
  return createDefaultInput();
}
