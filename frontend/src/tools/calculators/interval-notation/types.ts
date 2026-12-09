/**
 * Interval Notation Calculator — inequality ↔ interval.
 */

export type ConversionMode = 'to-interval' | 'to-inequality';

export type InequalityKind = 'one-sided' | 'two-sided' | 'compound';

export type CompoundJoin = 'and' | 'or';

export type CompareOp = 'lt' | 'gt' | 'lte' | 'gte';

export const MODE_LABELS: Record<ConversionMode, string> = {
  'to-interval': 'Inequality to interval',
  'to-inequality': 'Interval to inequality',
};

export const KIND_LABELS: Record<InequalityKind, string> = {
  'one-sided': 'One-sided',
  'two-sided': 'Two-sided',
  compound: 'Compound',
};

export const JOIN_LABELS: Record<CompoundJoin, string> = {
  and: 'AND (∩)',
  or: 'OR (∪)',
};

export const OP_SYMBOL: Record<CompareOp, string> = {
  lt: '<',
  gt: '>',
  lte: '≤',
  gte: '≥',
};

export const MODEL_NOTE =
  'Convert inequalities ↔ interval notation. Choose one-sided, two-sided, or compound (AND/OR). Infinity always uses parentheses.';

export const DISCLAIMER =
  'Educational interval-notation helper for real one-variable sets. Empty and all-real cases are reported explicitly.';

export interface IntervalNotationInput {
  mode: ConversionMode;
  kind: InequalityKind;
  /** One-sided: x ⊕ bound */
  simpleOp: CompareOp;
  bound: string;
  /** Two-sided: low ⊕ x ⊕ high */
  low: string;
  lowOp: CompareOp;
  highOp: CompareOp;
  high: string;
  /** Compound: first ⊕ a  JOIN  second ⊕ b */
  compoundJoin: CompoundJoin;
  leftOp: CompareOp;
  leftBound: string;
  rightOp: CompareOp;
  rightBound: string;
  /** Reverse mode free text */
  intervalText: string;
}

export interface SolutionRay {
  left: number | null;
  leftInclusive: boolean;
  right: number | null;
  rightInclusive: boolean;
}

export interface IntervalNotationResult {
  mode: ConversionMode;
  inequalityDisplay: string;
  intervalNotation: string;
  rays: readonly SolutionRay[];
  empty: boolean;
  allReals: boolean;
  endpointSummary: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  viewMin: number;
  viewMax: number;
}

export type IncFieldErrors = {
  form?: string;
  bound?: string;
  low?: string;
  high?: string;
  leftBound?: string;
  rightBound?: string;
  intervalText?: string;
};

export function createDefaultInput(): IntervalNotationInput {
  return {
    mode: 'to-interval',
    kind: 'one-sided',
    simpleOp: 'lte',
    bound: '5',
    low: '2',
    lowOp: 'lt',
    highOp: 'lte',
    high: '8',
    compoundJoin: 'or',
    leftOp: 'lt',
    leftBound: '-3',
    rightOp: 'gt',
    rightBound: '4',
    intervalText: '(2,8]',
  };
}

export function createBlankInput(): IntervalNotationInput {
  return {
    mode: 'to-interval',
    kind: 'one-sided',
    simpleOp: 'lte',
    bound: '',
    low: '',
    lowOp: 'lt',
    highOp: 'lte',
    high: '',
    compoundJoin: 'or',
    leftOp: 'lt',
    leftBound: '',
    rightOp: 'gt',
    rightBound: '',
    intervalText: '',
  };
}
