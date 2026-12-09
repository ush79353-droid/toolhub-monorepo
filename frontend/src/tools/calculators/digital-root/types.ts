/**
 * Digital Root Calculator — repeated digit sum → single digit (mod 9).
 */

export const MODEL_NOTE =
  'Digital root is the single digit left after repeatedly summing digits. For n > 0 it equals 1 + ((n − 1) mod 9); dr(0) = 0. Negatives use |n|.';

export const DISCLAIMER =
  'Educational integer helper. Decimals are rejected (no silent truncation). Large integers use BigInt digit-sum and mod-9 checks.';

/** Soft cap on digit count (absolute value) to keep UI responsive. */
export const MAX_DIGITS = 2000;

export interface DigitalRootInput {
  n: string;
}

export interface DigitReductionStep {
  /** Value before this digit sum (absolute digits string, no sign). */
  from: string;
  /** Expression like "5+6+8+4=23" */
  expression: string;
  /** Sum as decimal string */
  sum: string;
}

export interface DigitalRootResult {
  /** Original signed display */
  formattedInput: string;
  /** Absolute value used for reduction */
  absoluteValue: string;
  wasNegative: boolean;
  digitalRoot: number;
  moduloRoot: number;
  methodsAgree: boolean;
  reductionSteps: readonly DigitReductionStep[];
  stepCount: number;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type DrFieldErrors = {
  form?: string;
  n?: string;
};

export function createDefaultInput(): DigitalRootInput {
  return { n: '5684' };
}

export function createBlankInput(): DigitalRootInput {
  return { n: '' };
}
