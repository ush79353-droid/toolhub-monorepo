/**
 * Cube Root Calculator — ∛x for real numbers.
 */

export const MODEL_NOTE =
  'The real cube root ∛x is defined for every real x (including negatives). Perfect cubes return exact integers; others show a decimal approximation and a simplified radical when possible.';

export const DISCLAIMER =
  'Educational helper. Uses Math.cbrt for real roots. Symbolic simplification applies to integer inputs via prime factorization.';

export interface CubeRootInput {
  x: string;
}

export interface CubeRootResult {
  x: number;
  root: number;
  formattedX: string;
  formattedRoot: string;
  isPerfectCube: boolean;
  isExact: boolean;
  simplifiedCoeff: number | null;
  simplifiedRadicand: number | null;
  simplifiedLabel: string | null;
  verification: number;
  formattedVerification: string;
  verified: boolean;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type CrFieldErrors = {
  form?: string;
  x?: string;
};

export function createDefaultInput(): CubeRootInput {
  return { x: '125' };
}

export function createBlankInput(): CubeRootInput {
  return { x: '' };
}
