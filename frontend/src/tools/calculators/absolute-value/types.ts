/**
 * Absolute Value Calculator — |x| magnitude from zero.
 */

export const MODEL_NOTE =
  '|x| is the non-negative distance from x to 0. If x ≥ 0 then |x| = x; if x < 0 then |x| = −x.';

export const DISCLAIMER =
  'Educational helper. Absolute value always returns a non-negative result; it is not the same as absolute change (b − a).';

export type NumberSignKind = 'positive' | 'negative' | 'zero';

export interface AbsoluteValueInput {
  x: string;
}

export interface AbsoluteValueResult {
  x: number;
  abs: number;
  signKind: NumberSignKind;
  formattedX: string;
  formattedAbs: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type AvFieldErrors = {
  form?: string;
  x?: string;
};

export function createDefaultInput(): AbsoluteValueInput {
  return { x: '-25' };
}

export function createBlankInput(): AbsoluteValueInput {
  return { x: '' };
}
