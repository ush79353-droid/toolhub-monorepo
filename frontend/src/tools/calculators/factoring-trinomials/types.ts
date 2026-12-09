/**
 * Factoring Trinomials Calculator — ax² + bx + c over rationals/integers.
 */

export type FactoringMethod =
  | 'auto'
  | 'inspection'
  | 'ac'
  | 'grouping'
  | 'perfect-square';

export const METHOD_LABELS: Record<FactoringMethod, string> = {
  auto: 'Automatic',
  inspection: 'Factoring by inspection',
  ac: 'AC method (split middle term)',
  grouping: 'Factoring by grouping',
  'perfect-square': 'Perfect square recognition',
};

export const MODEL_NOTE =
  'Enter a, b, and c for ax² + bx + c (a ≠ 0). Automatic mode picks inspection, AC/grouping, or a perfect-square pattern when possible.';

export const DISCLAIMER =
  'Educational factoring helper over integers/rationals. If no rational linear factors exist, complex or irrational roots may still exist via the quadratic formula.';

export interface FactoringTrinomialsInput {
  method: FactoringMethod;
  a: string;
  b: string;
  c: string;
}

export interface FactorPair {
  p: number;
  q: number;
  r: number;
  s: number;
}

export interface FactoringTrinomialsResult {
  a: number;
  b: number;
  c: number;
  polynomial: string;
  factored: string;
  methodRequested: FactoringMethod;
  methodUsed: FactoringMethod;
  methodLabel: string;
  factorable: boolean;
  verified: boolean;
  verificationNote: string;
  gcf: number;
  factorPair: FactorPair | null;
  discriminant: number;
  rootNature: 'two-rational' | 'two-real' | 'repeated' | 'complex' | 'linear-factor';
  rootsNote: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type FactoringFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
};

export function createDefaultInput(): FactoringTrinomialsInput {
  return {
    method: 'auto',
    a: '2',
    b: '7',
    c: '3',
  };
}

export function createBlankInput(): FactoringTrinomialsInput {
  return {
    method: 'auto',
    a: '',
    b: '',
    c: '',
  };
}
