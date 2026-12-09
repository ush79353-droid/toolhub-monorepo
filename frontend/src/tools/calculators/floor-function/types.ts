/**
 * Floor Function Calculator — ⌊x⌋ greatest integer ≤ x.
 */

export const MODEL_NOTE =
  'Enter a real number x. The floor ⌊x⌋ is the greatest integer less than or equal to x (not truncation toward zero).';

export const DISCLAIMER =
  'Educational helper. Floor differs from ceiling and from truncation — especially for negative decimals. Uses finite JavaScript numbers (not arbitrary precision).';

export interface FloorInput {
  x: string;
}

export interface FloorResult {
  x: number;
  floor: number;
  ceiling: number;
  isInteger: boolean;
  formattedX: string;
  formattedFloor: string;
  formattedCeiling: string;
  differenceFormatted: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type FfFieldErrors = {
  form?: string;
  x?: string;
};

export function createDefaultInput(): FloorInput {
  return { x: '21.3' };
}

export function createBlankInput(): FloorInput {
  return { x: '' };
}
