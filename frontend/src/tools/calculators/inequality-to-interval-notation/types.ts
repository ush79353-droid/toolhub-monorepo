/**
 * Inequality ↔ Interval Notation Calculator.
 */

export type ConversionMode = 'to-interval' | 'to-inequality';

export type InequalityKind = 'simple' | 'compound-and' | 'compound-or';

export type CompareOp = 'lt' | 'gt' | 'lte' | 'gte';

export const MODE_LABELS: Record<ConversionMode, string> = {
  'to-interval': 'Inequality → Interval notation',
  'to-inequality': 'Interval notation → Inequality',
};

export const KIND_LABELS: Record<InequalityKind, string> = {
  simple: 'Single inequality',
  'compound-and': 'Compound (AND / between)',
  'compound-or': 'Compound (OR / union)',
};

export const OP_SYMBOL: Record<CompareOp, string> = {
  lt: '<',
  gt: '>',
  lte: '≤',
  gte: '≥',
};

export const MODEL_NOTE =
  'Convert inequalities to interval notation (or reverse). Use open/closed endpoints, unions, and ±∞. Infinity always uses parentheses.';

export const DISCLAIMER =
  'Educational notation converter for real one-variable solution sets. Empty and all-real cases are reported explicitly.';

export interface InequalityToIntervalInput {
  mode: ConversionMode;
  kind: InequalityKind;
  /** Simple: x ⊕ bound */
  simpleOp: CompareOp;
  bound: string;
  /** Compound AND: low ⊕ x ⊕ high */
  low: string;
  lowOp: CompareOp;
  highOp: CompareOp;
  high: string;
  /** Compound OR */
  leftOp: CompareOp;
  leftBound: string;
  rightOp: CompareOp;
  rightBound: string;
  /** Reverse mode free text, e.g. (-∞,5] ∪ (8,∞) */
  intervalText: string;
}

export interface SolutionRay {
  left: number | null;
  leftInclusive: boolean;
  right: number | null;
  rightInclusive: boolean;
}

export interface InequalityToIntervalResult {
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

export type IinFieldErrors = {
  form?: string;
  bound?: string;
  low?: string;
  high?: string;
  leftBound?: string;
  rightBound?: string;
  intervalText?: string;
};

export function createDefaultInput(): InequalityToIntervalInput {
  return {
    mode: 'to-interval',
    kind: 'compound-and',
    simpleOp: 'lt',
    bound: '5',
    low: '2',
    lowOp: 'lt',
    highOp: 'lte',
    high: '8',
    leftOp: 'lt',
    leftBound: '-2',
    rightOp: 'gt',
    rightBound: '3',
    intervalText: '(2,8]',
  };
}

export function createBlankInput(): InequalityToIntervalInput {
  return {
    mode: 'to-interval',
    kind: 'compound-and',
    simpleOp: 'lt',
    bound: '',
    low: '',
    lowOp: 'lt',
    highOp: 'lte',
    high: '',
    leftOp: 'lt',
    leftBound: '',
    rightOp: 'gt',
    rightBound: '',
    intervalText: '',
  };
}
