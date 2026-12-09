/**
 * Average Calculator — arithmetic mean of a number list.
 */

export const MODEL_NOTE =
  'Enter numbers separated by commas, spaces, or new lines. The calculator finds the sum, count, and arithmetic mean.';

export const DISCLAIMER =
  'Educational helper. This tool computes the arithmetic mean only — not median, mode, or weighted average.';

export interface AverageInput {
  numbers: string;
}

export interface AverageResult {
  values: readonly number[];
  sum: number;
  count: number;
  average: number;
  minimum: number;
  maximum: number;
  formattedValues: string;
  formattedSum: string;
  formattedAverage: string;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type AvgFieldErrors = {
  form?: string;
  numbers?: string;
};

export function createDefaultInput(): AverageInput {
  return { numbers: '12, 18, 20, 25, 30' };
}

export function createBlankInput(): AverageInput {
  return { numbers: '' };
}
