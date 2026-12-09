/**
 * Graphing Inequalities on a Number Line Calculator.
 */

export type InequalityKind =
  | 'lt'
  | 'gt'
  | 'lte'
  | 'gte'
  | 'compound-and'
  | 'compound-or';

export type CompareOp = 'lt' | 'gt' | 'lte' | 'gte';

export const KIND_LABELS: Record<InequalityKind, string> = {
  lt: 'Less than (<)',
  gt: 'Greater than (>)',
  lte: 'Less than or equal to (≤)',
  gte: 'Greater than or equal to (≥)',
  'compound-and': 'Compound (AND / between)',
  'compound-or': 'Compound (OR)',
};

export const OP_SYMBOL: Record<CompareOp, string> = {
  lt: '<',
  gt: '>',
  lte: '≤',
  gte: '≥',
};

export const MODEL_NOTE =
  'Choose an inequality type, enter coefficients/bounds, and read the number line, interval notation, and set-builder form. Dividing by a negative reverses the inequality.';

export const DISCLAIMER =
  'Educational one-variable inequality helper. Graphs show real-line solution sets; empty or all-real cases are reported explicitly.';

export interface GraphingInequalitiesInput {
  kind: InequalityKind;
  /** Coefficient of x for simple inequalities (ax ⊕ b). */
  coeff: string;
  bound: string;
  /** Compound AND: low ⊕ x ⊕ high */
  low: string;
  lowOp: CompareOp;
  highOp: CompareOp;
  high: string;
  /** Compound OR: x ⊕ leftBound OR x ⊕ rightBound */
  leftOp: CompareOp;
  leftBound: string;
  rightOp: CompareOp;
  rightBound: string;
}

/** One connected component on the real line. */
export interface SolutionRay {
  left: number | null; // null = −∞
  leftInclusive: boolean;
  right: number | null; // null = +∞
  rightInclusive: boolean;
}

export interface GraphingInequalitiesResult {
  kind: InequalityKind;
  inequalityDisplay: string;
  simplifiedDisplay: string;
  rays: readonly SolutionRay[];
  intervalNotation: string;
  setBuilder: string;
  empty: boolean;
  allReals: boolean;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  /** Graph window hints */
  viewMin: number;
  viewMax: number;
}

export type GraphingFieldErrors = {
  form?: string;
  coeff?: string;
  bound?: string;
  low?: string;
  high?: string;
  leftBound?: string;
  rightBound?: string;
};

export function createDefaultInput(): GraphingInequalitiesInput {
  return {
    kind: 'lte',
    coeff: '1',
    bound: '3',
    low: '-2',
    lowOp: 'lt',
    highOp: 'lte',
    high: '5',
    leftOp: 'lt',
    leftBound: '-2',
    rightOp: 'gt',
    rightBound: '5',
  };
}

export function createBlankInput(): GraphingInequalitiesInput {
  return {
    kind: 'lte',
    coeff: '1',
    bound: '',
    low: '',
    lowOp: 'lt',
    highOp: 'lte',
    high: '',
    leftOp: 'lt',
    leftBound: '',
    rightOp: 'gt',
    rightBound: '',
  };
}
