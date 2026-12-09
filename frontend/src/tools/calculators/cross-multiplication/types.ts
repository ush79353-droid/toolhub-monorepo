/**
 * Cross Multiplication Calculator — proportions A/B = C/D.
 */

export const MODEL_NOTE =
  'Enter three known values and leave one blank to solve, or enter all four to compare / check equivalence. Denominators cannot be zero.';

export const DISCLAIMER =
  'Educational proportion helper. Cross products use exact integer math when all inputs are integers; otherwise floating-point with a small tolerance.';

export type XmMode =
  | 'solveA'
  | 'solveB'
  | 'solveC'
  | 'solveD'
  | 'compare'
  | 'equivalent';

export const MODE_LABELS: Record<XmMode, string> = {
  solveA: 'Solve for A',
  solveB: 'Solve for B',
  solveC: 'Solve for C',
  solveD: 'Solve for D',
  compare: 'Compare fractions',
  equivalent: 'Check equivalent fractions',
};

export type XmUnknown = 'A' | 'B' | 'C' | 'D';

export interface XmInput {
  mode: XmMode;
  a: string;
  b: string;
  c: string;
  d: string;
}

export type CompareOutcome = 'equal' | 'firstGreater' | 'secondGreater';

export interface XmResult {
  mode: XmMode;
  unknown: XmUnknown | null;
  a: number;
  b: number;
  c: number;
  d: number;
  formattedA: string;
  formattedB: string;
  formattedC: string;
  formattedD: string;
  crossAD: number;
  crossBC: number;
  formattedCrossAD: string;
  formattedCrossBC: string;
  solvedValue: number | null;
  formattedSolved: string | null;
  compareOutcome: CompareOutcome | null;
  equivalent: boolean | null;
  verified: boolean;
  proportionLabel: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type XmFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
  d?: string;
};

export function createDefaultInput(): XmInput {
  return { mode: 'solveC', a: '2', b: '3', c: '', d: '12' };
}

export function createBlankInput(): XmInput {
  return { mode: 'solveC', a: '', b: '', c: '', d: '' };
}
