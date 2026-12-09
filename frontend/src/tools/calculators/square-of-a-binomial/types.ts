/**
 * Square of a Binomial Calculator — (a±b)² and (ax+b)².
 */

export const MODEL_NOTE =
  'Expand (a±b)² or (ax+b)². Optional solver needs a known middle or constant coefficient — one free term alone cannot determine the other.';

export const DISCLAIMER =
  'Educational binomial-square helper. Results use a²±2ab+b² or a²x²+2abx+b². Solver paths require enough independent data.';

export type SobMode = 'simple' | 'linear';
export type BinomialForm = 'sum' | 'diff';
export type SolveTarget = 'a' | 'b';

export interface SquareOfBinomialInput {
  mode: SobMode;
  form: BinomialForm;
  /** First term / coefficient of x. */
  a: string;
  /** Second term / constant. */
  b: string;
  solveUnknown: boolean;
  solveTarget: SolveTarget;
  /** Known middle coefficient 2ab (or ±2ab for difference). */
  middleM: string;
  /** Known constant term b² (or square result for numeric simple). */
  constantC: string;
}

export interface SquareOfBinomialResult {
  mode: SobMode;
  form: BinomialForm;
  original: string;
  identity: string;
  substitution: string;
  expanded: string;
  primaryResult: string;
  a2: number | null;
  middle: number | null;
  b2: number | null;
  solvedValues: readonly string[];
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type SobFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  middleM?: string;
  constantC?: string;
};

export function createDefaultInput(): SquareOfBinomialInput {
  return {
    mode: 'simple',
    form: 'sum',
    a: '3',
    b: '2',
    solveUnknown: false,
    solveTarget: 'b',
    middleM: '',
    constantC: '',
  };
}

export function createBlankInput(): SquareOfBinomialInput {
  return {
    mode: 'simple',
    form: 'sum',
    a: '',
    b: '',
    solveUnknown: false,
    solveTarget: 'b',
    middleM: '',
    constantC: '',
  };
}

export function createLinearDefaultInput(): SquareOfBinomialInput {
  return {
    mode: 'linear',
    form: 'sum',
    a: '2',
    b: '3',
    solveUnknown: false,
    solveTarget: 'b',
    middleM: '',
    constantC: '',
  };
}
