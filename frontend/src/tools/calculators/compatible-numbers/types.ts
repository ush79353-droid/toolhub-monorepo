/**
 * Compatible Numbers Calculator — mental-math friendly nearby values.
 */

export const MODEL_NOTE =
  'Compatible numbers are nearby convenient values for mental estimation. The estimate is separate from the exact arithmetic result.';

export const DISCLAIMER =
  'Educational estimation helper. Compatible numbers usually approximate — they are not always mathematically equivalent to the original expression.';

export type CompatibleOp =
  | 'addition'
  | 'subtraction'
  | 'multiplication'
  | 'division';

export const OP_LABELS: Record<CompatibleOp, string> = {
  addition: 'Addition',
  subtraction: 'Subtraction',
  multiplication: 'Multiplication',
  division: 'Division',
};

export const OP_SYMBOLS: Record<CompatibleOp, string> = {
  addition: '+',
  subtraction: '−',
  multiplication: '×',
  division: '÷',
};

export interface CompatibleInput {
  operation: CompatibleOp;
  a: string;
  b: string;
}

export interface CompatibleSuggestion {
  aPrime: number;
  bPrime: number;
  estimated: number;
  absError: number;
  relError: number | null;
  easeScore: number;
  preservesExact: boolean;
  label: string;
}

export interface CompatibleResult {
  operation: CompatibleOp;
  a: number;
  b: number;
  formattedA: string;
  formattedB: string;
  aPrime: number;
  bPrime: number;
  formattedAPrime: string;
  formattedBPrime: string;
  exact: number;
  estimated: number;
  formattedExact: string;
  formattedEstimated: string;
  absError: number;
  formattedAbsError: string;
  relError: number | null;
  preservesExact: boolean;
  originalExpression: string;
  compatibleExpression: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  alternatives: readonly CompatibleSuggestion[];
}

export type CnFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
};

export function createDefaultInput(): CompatibleInput {
  return { operation: 'addition', a: '48', b: '32' };
}

export function createBlankInput(): CompatibleInput {
  return { operation: 'addition', a: '', b: '' };
}
