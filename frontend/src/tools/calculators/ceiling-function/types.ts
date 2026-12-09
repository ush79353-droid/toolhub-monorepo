/**
 * Ceiling Function Calculator — ⌈x⌉ smallest integer ≥ x.
 */

export const MODEL_NOTE =
  'Enter a real number x. The ceiling ⌈x⌉ is the smallest integer greater than or equal to x (not ordinary rounding).';

export const DISCLAIMER =
  'Educational helper. Ceiling differs from floor and from nearest-integer rounding — especially for negative decimals.';

export interface CeilingInput {
  x: string;
}

export interface CeilingResult {
  x: number;
  ceiling: number;
  isInteger: boolean;
  formattedX: string;
  formattedCeiling: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type CfFieldErrors = {
  form?: string;
  x?: string;
};

export function createDefaultInput(): CeilingInput {
  return { x: '11.2' };
}

export function createBlankInput(): CeilingInput {
  return { x: '' };
}
