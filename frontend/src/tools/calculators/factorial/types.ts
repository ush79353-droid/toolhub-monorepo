/**
 * Factorial Calculator — n! via exact BigInt product.
 */

export const MODEL_NOTE =
  'Enter a non-negative integer n. The calculator computes n! = n×(n−1)×…×1 with BigInt (0! = 1). Decimals and negatives are rejected in standard mode.';

export const DISCLAIMER =
  'Educational integer helper. Standard factorial is defined for non-negative integers. Gamma/double-factorial topics are educational only in the guide.';

/** Soft cap to keep UI responsive (100! is already huge; 500 is still fine for BigInt). */
export const MAX_N = 500;

export interface FactorialInput {
  n: string;
}

export interface FactorialResult {
  n: number;
  value: string;
  notation: string;
  expansion: string;
  termCount: number;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type FactFieldErrors = {
  form?: string;
  n?: string;
};

export function createDefaultInput(): FactorialInput {
  return { n: '5' };
}

export function createBlankInput(): FactorialInput {
  return { n: '' };
}
