/**
 * Average Percentage Calculator — simple or weighted mean of percentages.
 */

export type AveragePercentageMode = 'simple' | 'weighted';

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const MODE_OPTIONS = [
  { id: 'simple' as const, label: 'Simple average' },
  { id: 'weighted' as const, label: 'Weighted average' },
] as const;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const MIN_ROWS = 2;
/** Practical cap so the form stays usable. */
export const MAX_ROWS = 50;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODEL_NOTE =
  'Simple average = sum of percentages ÷ count. Weighted average = Σ(percentage × weight) ÷ Σ(weights). Weights are relative importance, not required to total 100.';

export const DISCLAIMER =
  'Educational tool only. Averaging percentages without matching denominators or weights can mislead — use weights (or sample sizes) when parts differ in size.';

export interface PercentageRow {
  id: string;
  percentage: string;
  /** Used in weighted mode; ignored for simple average. */
  weight: string;
}

export interface AveragePercentageInput {
  mode: AveragePercentageMode;
  rows: PercentageRow[];
  nextRowId: number;
  precision: DecimalPrecision;
  /** When false, percentages must be 0–100. */
  allowOver100: boolean;
}

export interface AveragePercentageResult {
  mode: AveragePercentageMode;
  average: number;
  formattedAverage: string;
  count: number;
  sum: number;
  formattedSum: string;
  weightedSum: number | null;
  formattedWeightedSum: string | null;
  totalWeight: number | null;
  formattedTotalWeight: string | null;
  formulaText: string;
  breakdownLines: readonly string[];
  explanation: string;
}

export type AveragePercentageFieldErrors = {
  form?: string;
  rows?: Record<string, { percentage?: string; weight?: string }>;
};

export function createRow(
  id: string,
  percentage = '',
  weight = '',
): PercentageRow {
  return { id, percentage, weight };
}

export function createDefaultInput(): AveragePercentageInput {
  return {
    mode: 'simple',
    rows: [
      createRow('row-1', '80', '20'),
      createRow('row-2', '90', '30'),
      createRow('row-3', '70', '50'),
    ],
    nextRowId: 4,
    precision: DEFAULT_PRECISION,
    allowOver100: false,
  };
}

export function createBlankInput(
  mode: AveragePercentageMode = 'simple',
): AveragePercentageInput {
  return {
    mode,
    rows: [createRow('row-1'), createRow('row-2')],
    nextRowId: 3,
    precision: DEFAULT_PRECISION,
    allowOver100: false,
  };
}
