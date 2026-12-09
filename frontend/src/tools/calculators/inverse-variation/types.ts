/**
 * Inverse Variation Calculator — y = k/x; solve for any one missing variable.
 */

export const MODEL_NOTE =
  'Enter any two of k, x, and y. The calculator finds the missing value from y = k/x (equivalently xy = k). Leave the unknown blank.';

export const DISCLAIMER =
  'Educational inverse-proportion helper. The graph is a rectangular hyperbola with asymptotes at the axes. x = 0 is undefined.';

export type SolvedVariable = 'y' | 'x' | 'k' | 'verified';

export interface InverseVariationInput {
  k: string;
  x: string;
  y: string;
}

export interface InverseVariationResult {
  solved: SolvedVariable;
  y: number;
  x: number;
  k: number;
  formattedY: string;
  formattedX: string;
  formattedK: string;
  equation: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type InverseVariationFieldErrors = {
  form?: string;
  y?: string;
  x?: string;
  k?: string;
};

export function createDefaultInput(): InverseVariationInput {
  return {
    k: '24',
    x: '6',
    y: '',
  };
}

export function createBlankInput(): InverseVariationInput {
  return {
    k: '',
    x: '',
    y: '',
  };
}
