/**
 * Factor Calculator — factors, pairs, prime factorization.
 */

export const MODEL_NOTE =
  'Enter an integer to list its positive factors, factor pairs, and prime factorization. Negatives use |n|; 0 has infinitely many divisors and is not expanded.';

export const DISCLAIMER =
  'Educational integer helper. Factors of n mean positive divisors of |n|. 1 is neither prime nor composite; primes have exactly two positive factors.';

/** Absolute value limit (safe integer factor loop). */
export const MAX_ABS = 1_000_000_000_000; // 1e12

export type FactorView = 'all' | 'pairs' | 'primes' | 'factorization';

export const VIEW_LABELS: Record<FactorView, string> = {
  all: 'All factors',
  pairs: 'Factor pairs',
  primes: 'Prime factors',
  factorization: 'Prime factorization',
};

export interface FactorInput {
  n: string;
  view: FactorView;
}

export interface FactorPair {
  a: number;
  b: number;
  label: string;
}

export interface PrimePower {
  prime: number;
  exponent: number;
}

export type NumberClass = 'prime' | 'composite' | 'one' | 'zero' | 'negative';

export interface FactorResult {
  original: number;
  absolute: number;
  wasNegative: boolean;
  factors: readonly number[];
  factorCount: number;
  pairs: readonly FactorPair[];
  distinctPrimes: readonly number[];
  repeatedPrimes: readonly number[];
  primePowers: readonly PrimePower[];
  factorizationLabel: string;
  numberClass: NumberClass;
  classLabel: string;
  treeLines: readonly string[];
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  infiniteFactors: boolean;
}

export type FacFieldErrors = {
  form?: string;
  n?: string;
};

export function createDefaultInput(): FactorInput {
  return { n: '36', view: 'all' };
}

export function createBlankInput(): FactorInput {
  return { n: '', view: 'all' };
}
