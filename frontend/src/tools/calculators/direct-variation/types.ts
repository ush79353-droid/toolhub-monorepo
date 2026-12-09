/**
 * Direct Variation Calculator — y = kx; solve for any one missing variable.
 */

export const MODEL_NOTE =
  'Enter any two of y, x, and k. The calculator finds the missing value from y = kx. Leave the unknown blank.';

export const DISCLAIMER =
  'Educational direct-proportion helper. The graph shows y = kx through the origin. Special cases (x = 0, k = 0) are validated explicitly.';

export type SolvedVariable = 'y' | 'x' | 'k' | 'verified';

export interface DirectVariationInput {
  y: string;
  x: string;
  k: string;
}

export interface DirectVariationResult {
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

export type DirectVariationFieldErrors = {
  form?: string;
  y?: string;
  x?: string;
  k?: string;
};

export function createDefaultInput(): DirectVariationInput {
  return {
    y: '',
    x: '8',
    k: '12',
  };
}

export function createBlankInput(): DirectVariationInput {
  return {
    y: '',
    x: '',
    k: '',
  };
}
