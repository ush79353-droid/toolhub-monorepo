/**
 * Binomial Coefficient Calculator — n choose k with BigInt.
 */

export const MAX_N = 10_000;

export const MODEL_NOTE =
  'C(n, k) = n! / (k! (n−k)!). Order does not matter. Exact BigInt arithmetic; k > n yields 0.';

export const DISCLAIMER =
  'Educational combinatorics helper for non-negative integers. Extremely large n may be limited for performance.';

export interface BinomialCoefficientInput {
  n: string;
  k: string;
}

export interface BinomialCoefficientResult {
  n: number;
  k: number;
  value: bigint;
  formatted: string;
  expression: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  isZeroConvention: boolean;
}

export type BinomialCoefficientFieldErrors = {
  form?: string;
  n?: string;
  k?: string;
};

export function createDefaultInput(): BinomialCoefficientInput {
  return { n: '5', k: '2' };
}

export function createBlankInput(): BinomialCoefficientInput {
  return { n: '', k: '' };
}
