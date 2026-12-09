/**
 * Adding and Subtracting Fractions — simple / mixed, + / −.
 */

export const MODEL_NOTE =
  'Choose addition or subtraction, then enter two fractions (simple or mixed). Results use the LCD, then simplify with GCD.';

export const DISCLAIMER =
  'Educational fraction helper. Denominators must be nonzero integers. Results are reduced to lowest terms.';

export type FractionOp = 'add' | 'subtract';
export type FractionFormat = 'simple' | 'mixed';

export interface FractionParts {
  whole: string;
  numerator: string;
  denominator: string;
}

export interface AddSubFractionsInput {
  operation: FractionOp;
  format: FractionFormat;
  first: FractionParts;
  second: FractionParts;
}

export interface FractionValue {
  numerator: number;
  denominator: number;
}

export interface MixedDisplay {
  whole: number;
  numerator: number;
  denominator: number;
  negative: boolean;
}

export interface AddSubFractionsResult {
  operation: FractionOp;
  format: FractionFormat;
  firstLabel: string;
  secondLabel: string;
  expression: string;
  unsimplified: FractionValue;
  unsimplifiedLabel: string;
  simplified: FractionValue;
  simplifiedLabel: string;
  mixed: MixedDisplay | null;
  mixedLabel: string | null;
  lcd: number;
  likeDenominators: boolean;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type AsfFieldErrors = {
  form?: string;
  firstNum?: string;
  firstDen?: string;
  firstWhole?: string;
  secondNum?: string;
  secondDen?: string;
  secondWhole?: string;
};

export function emptyParts(): FractionParts {
  return { whole: '', numerator: '', denominator: '' };
}

export function createDefaultInput(): AddSubFractionsInput {
  return {
    operation: 'add',
    format: 'simple',
    first: { whole: '', numerator: '1', denominator: '2' },
    second: { whole: '', numerator: '1', denominator: '3' },
  };
}

export function createBlankInput(): AddSubFractionsInput {
  return {
    operation: 'add',
    format: 'simple',
    first: emptyParts(),
    second: emptyParts(),
  };
}
