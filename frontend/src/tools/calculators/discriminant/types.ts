/**
 * Discriminant Calculator — D = b² − 4ac for ax² + bx + c = 0.
 */

export type DiscriminantMode =
  | 'discriminant'
  | 'roots'
  | 'vertex'
  | 'axis';

export const MODE_LABELS: Record<DiscriminantMode, string> = {
  discriminant: 'Discriminant',
  roots: 'Roots',
  vertex: 'Vertex',
  axis: 'Axis of symmetry',
};

export const MODEL_NOTE =
  'Enter a, b, and c for ax² + bx + c = 0 (a ≠ 0). Choose a mode to view D, roots, vertex, or the axis of symmetry.';

export const DISCLAIMER =
  'Educational quadratic helper. Complex roots use standard a ± bi notation. Floating-point results may show tiny residuals near repeated roots.';

export type RootNature = 'two-distinct-real' | 'repeated-real' | 'complex';

export interface DiscriminantInput {
  mode: DiscriminantMode;
  a: string;
  b: string;
  c: string;
}

export interface DiscriminantResult {
  mode: DiscriminantMode;
  a: number;
  b: number;
  c: number;
  equation: string;
  discriminant: number;
  nature: RootNature;
  natureLabel: string;
  root1: string;
  root2: string | null;
  vertexH: number;
  vertexK: number;
  vertexFormatted: string;
  vertexForm: string;
  axisFormatted: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type DiscriminantFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
};

export function createDefaultInput(): DiscriminantInput {
  return {
    mode: 'discriminant',
    a: '1',
    b: '-5',
    c: '6',
  };
}

export function createBlankInput(): DiscriminantInput {
  return {
    mode: 'discriminant',
    a: '',
    b: '',
    c: '',
  };
}
