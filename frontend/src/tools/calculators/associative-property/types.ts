/**
 * Associative Property Calculator — (a∘b)∘c = a∘(b∘c) for + / ×.
 */

export const MODEL_NOTE =
  'Enter three numbers and choose addition or multiplication. Both groupings are calculated independently and compared.';

export const DISCLAIMER =
  'Educational helper. Addition and multiplication are associative; subtraction and division generally are not.';

export type AssociativeOp = 'addition' | 'multiplication';

export interface AssociativeInput {
  operation: AssociativeOp;
  a: string;
  b: string;
  c: string;
}

export interface AssociativeResult {
  operation: AssociativeOp;
  a: number;
  b: number;
  c: number;
  formattedA: string;
  formattedB: string;
  formattedC: string;
  lhsInner: number;
  lhs: number;
  rhsInner: number;
  rhs: number;
  formattedLhs: string;
  formattedRhs: string;
  difference: number;
  equal: boolean;
  lhsExpression: string;
  rhsExpression: string;
  propertyFormula: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type ApFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
};

export function createDefaultInput(): AssociativeInput {
  return { operation: 'addition', a: '2', b: '3', c: '4' };
}

export function createBlankInput(): AssociativeInput {
  return { operation: 'addition', a: '', b: '', c: '' };
}
