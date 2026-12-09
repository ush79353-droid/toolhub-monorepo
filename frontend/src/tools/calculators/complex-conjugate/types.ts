/**
 * Complex Conjugate Calculator — z = a+bi → conjugate a−bi.
 */

export const MODEL_NOTE =
  'For z = a + bi, the conjugate is z̄ = a − bi. Real part stays; imaginary sign flips. On the plane, that is reflection across the real axis.';

export const DISCLAIMER =
  'Educational complex-arithmetic helper. Displayed decimals use a fixed readable precision.';

export interface ComplexConjugateInput {
  real: string;
  imag: string;
}

export interface ComplexConjugateResult {
  real: number;
  imag: number;
  conjReal: number;
  conjImag: number;
  formattedZ: string;
  formattedConj: string;
  sum: string;
  difference: string;
  product: string;
  modulus: number;
  formattedModulus: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type ComplexConjugateFieldErrors = {
  form?: string;
  real?: string;
  imag?: string;
};

export function createDefaultInput(): ComplexConjugateInput {
  return { real: '3', imag: '4' };
}

export function createBlankInput(): ComplexConjugateInput {
  return { real: '', imag: '' };
}
