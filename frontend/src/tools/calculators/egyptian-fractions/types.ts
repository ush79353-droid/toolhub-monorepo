/**
 * Egyptian Fractions Calculator — greedy unit-fraction expansion.
 */

export const MODEL_NOTE =
  'Enter a positive fraction a/b. The greedy algorithm writes it as a sum of distinct unit fractions 1/n₁ + 1/n₂ + …. Improper fractions show an integer part first.';

export const DISCLAIMER =
  'Educational exact-arithmetic helper. Only the greedy Egyptian expansion is implemented. Negative inputs are rejected — classic Egyptian fractions use positive unit fractions.';

/** Safety caps for greedy expansion. */
export const MAX_TERMS = 40;
export const MAX_DENOM_DIGITS = 80;

export interface EgyptianFractionsInput {
  numerator: string;
  denominator: string;
}

export interface EgyptianStep {
  remainingNum: string;
  remainingDen: string;
  unitDen: string;
  nextNum: string;
  nextDen: string;
  expression: string;
}

export interface EgyptianFractionsResult {
  originalLabel: string;
  simplifiedNum: string;
  simplifiedDen: string;
  simplifiedLabel: string;
  integerPart: string;
  unitDenominators: readonly string[];
  expansionLabel: string;
  termCount: number;
  verified: boolean;
  reconstructedLabel: string;
  steps: readonly string[];
  greedySteps: readonly EgyptianStep[];
  primaryResult: string;
  secondaryLines: readonly string[];
  explanation: string;
}

export type EfFieldErrors = {
  form?: string;
  numerator?: string;
  denominator?: string;
};

export function createDefaultInput(): EgyptianFractionsInput {
  return { numerator: '3', denominator: '7' };
}

export function createBlankInput(): EgyptianFractionsInput {
  return { numerator: '', denominator: '' };
}
