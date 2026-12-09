/**
 * Graphing Quadratic Inequalities Calculator.
 */

export type InequalityOp = 'gt' | 'gte' | 'lt' | 'lte';

export const OP_SYMBOL: Record<InequalityOp, string> = {
  gt: '>',
  gte: '≥',
  lt: '<',
  lte: '≤',
};

export const OP_LABELS: Record<InequalityOp, string> = {
  gt: 'Greater than (>)',
  gte: 'Greater than or equal to (≥)',
  lt: 'Less than (<)',
  lte: 'Less than or equal to (≤)',
};

export const MODEL_NOTE =
  'Enter a, b, c for ax² + bx + c ⊕ 0 (a ≠ 0). Roots come from the discriminant; the parabola shows where the inequality holds.';

export const DISCLAIMER =
  'Educational quadratic-inequality helper. Graphs and intervals are for real x; empty and all-real cases are reported explicitly.';

export interface GraphingQuadraticInequalitiesInput {
  a: string;
  b: string;
  c: string;
  op: InequalityOp;
}

/** One connected solution component on the real line. */
export interface SolutionInterval {
  left: number | null;
  leftInclusive: boolean;
  right: number | null;
  rightInclusive: boolean;
}

export type RootNature = 'two-distinct' | 'repeated' | 'none';

export interface GraphingQuadraticInequalitiesResult {
  a: number;
  b: number;
  c: number;
  op: InequalityOp;
  quadraticDisplay: string;
  inequalityDisplay: string;
  discriminant: number;
  rootNature: RootNature;
  roots: readonly number[];
  rootLabels: readonly string[];
  vertexX: number;
  vertexY: number;
  opensUp: boolean;
  intervals: readonly SolutionInterval[];
  intervalNotation: string;
  empty: boolean;
  allReals: boolean;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  viewXMin: number;
  viewXMax: number;
  viewYMin: number;
  viewYMax: number;
}

export type GqiFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
};

export function createDefaultInput(): GraphingQuadraticInequalitiesInput {
  return {
    a: '1',
    b: '-5',
    c: '6',
    op: 'gt',
  };
}

export function createBlankInput(): GraphingQuadraticInequalitiesInput {
  return {
    a: '',
    b: '',
    c: '',
    op: 'gt',
  };
}
