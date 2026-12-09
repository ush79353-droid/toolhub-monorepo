/**
 * Consecutive Integers Calculator — sequences, sums, and reverse solve.
 */

export const MODEL_NOTE =
  'Consecutive integers differ by 1; consecutive even/odd integers differ by 2. Sequences and sums use exact integer arithmetic.';

export const DISCLAIMER =
  'Educational number-sequence helper. From-sum solutions exist only when the starting value is an integer of the correct parity.';

export type CiMode =
  | 'consecutive'
  | 'even'
  | 'odd'
  | 'sum'
  | 'fromSum'
  | 'countRange';

export type CiSequenceKind = 'integer' | 'even' | 'odd';

export const MODE_LABELS: Record<CiMode, string> = {
  consecutive: 'Consecutive integers',
  even: 'Consecutive even integers',
  odd: 'Consecutive odd integers',
  sum: 'Sum of consecutive integers',
  fromSum: 'Find consecutive integers from their sum',
  countRange: 'Find the number of consecutive integers',
};

export interface CiInput {
  mode: CiMode;
  /** Used in fromSum to choose integer / even / odd sequence. */
  fromSumKind: CiSequenceKind;
  start: string;
  count: string;
  sum: string;
  end: string;
}

export interface CiResult {
  mode: CiMode;
  kind: CiSequenceKind;
  start: number;
  end: number;
  count: number;
  commonDifference: number;
  sequence: readonly number[];
  sum: number;
  average: number;
  formattedSequence: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  noSolution?: boolean;
}

export type CiFieldErrors = {
  form?: string;
  start?: string;
  count?: string;
  sum?: string;
  end?: string;
};

export function createDefaultInput(): CiInput {
  return {
    mode: 'consecutive',
    fromSumKind: 'integer',
    start: '5',
    count: '5',
    sum: '35',
    end: '12',
  };
}

export function createBlankInput(): CiInput {
  return {
    mode: 'consecutive',
    fromSumKind: 'integer',
    start: '',
    count: '',
    sum: '',
    end: '',
  };
}
