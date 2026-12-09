/**
 * Diamond Problem Calculator — product/sum factor diamond (a, b, a×b, a+b).
 */

export type DiamondMode = 'two-factors' | 'one-factor' | 'product-sum';

export type KnownSecondary = 'product' | 'sum';

export const MODE_LABELS: Record<DiamondMode, string> = {
  'two-factors': 'Given two factors',
  'one-factor': 'Given one factor + product or sum',
  'product-sum': 'Given product and sum',
};

export const MODEL_NOTE =
  'Fill the diamond: top = product a×b, left/right = factors, bottom = sum a+b. Choose a mode for which values you know.';

export const DISCLAIMER =
  'Educational algebra helper for factor–sum–product diamonds. Complex factor pairs are reported as “no real factor pair” when the discriminant is negative.';

export interface DiamondProblemInput {
  mode: DiamondMode;
  factorA: string;
  factorB: string;
  knownFactor: string;
  knownSecondary: KnownSecondary;
  productOrSum: string;
  product: string;
  sum: string;
}

export interface DiamondProblemResult {
  mode: DiamondMode;
  factorA: number;
  factorB: number;
  product: number;
  sum: number;
  discriminant: number | null;
  isRepeated: boolean;
  noRealSolution: boolean;
  formattedA: string;
  formattedB: string;
  formattedProduct: string;
  formattedSum: string;
  equation: string | null;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type DiamondProblemFieldErrors = {
  form?: string;
  factorA?: string;
  factorB?: string;
  knownFactor?: string;
  productOrSum?: string;
  product?: string;
  sum?: string;
};

export function createDefaultInput(): DiamondProblemInput {
  return {
    mode: 'product-sum',
    factorA: '13',
    factorB: '4',
    knownFactor: '5',
    knownSecondary: 'product',
    productOrSum: '30',
    product: '12',
    sum: '7',
  };
}

export function createBlankInput(): DiamondProblemInput {
  return {
    mode: 'product-sum',
    factorA: '',
    factorB: '',
    knownFactor: '',
    knownSecondary: 'product',
    productOrSum: '',
    product: '',
    sum: '',
  };
}
