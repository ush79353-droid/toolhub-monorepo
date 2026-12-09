/**
 * Percentage of a Percentage Calculator — %×%, % of value, successive changes.
 */

export type PopMode =
  | 'of-percentage'
  | 'of-value'
  | 'successive';

export type ChangeDirection = 'increase' | 'decrease';

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODE_META: readonly {
  id: PopMode;
  title: string;
}[] = [
  { id: 'of-percentage', title: 'Percentage of a percentage' },
  { id: 'of-value', title: 'Percentage of a value' },
  { id: 'successive', title: 'Successive percentage changes' },
] as const;

export const MODEL_NOTE =
  'Percentage of a percentage multiplies two percents and divides by 100 (e.g. 40% of 90% = 36%). That is not the same as applying successive % changes to a value.';

export const DISCLAIMER =
  'Do not confuse % of % with percentage points or with compounding successive increases/decreases on a base value.';

export interface OfPercentageFields {
  p1: string;
  p2: string;
}

export interface OfValueFields {
  percent: string;
  value: string;
}

export interface SuccessiveFields {
  value: string;
  p1: string;
  p2: string;
  dir1: ChangeDirection;
  dir2: ChangeDirection;
}

export interface PercentageOfPercentageInput {
  openMode: PopMode;
  precision: DecimalPrecision;
  ofPercentage: OfPercentageFields;
  ofValue: OfValueFields;
  successive: SuccessiveFields;
}

export interface PercentageOfPercentageResult {
  mode: PopMode;
  primary: number;
  formattedPrimary: string;
  primarySuffix: string;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
  intermediate?: number;
  formattedIntermediate?: string;
}

export type PercentageOfPercentageFieldErrors = {
  form?: string;
  p1?: string;
  p2?: string;
  percent?: string;
  value?: string;
  dir1?: string;
  dir2?: string;
};

export function createDefaultInput(): PercentageOfPercentageInput {
  return {
    openMode: 'of-percentage',
    precision: DEFAULT_PRECISION,
    ofPercentage: { p1: '40', p2: '90' },
    ofValue: { percent: '25', value: '200' },
    successive: {
      value: '100',
      p1: '10',
      p2: '20',
      dir1: 'increase',
      dir2: 'increase',
    },
  };
}

export function createBlankInput(): PercentageOfPercentageInput {
  return {
    openMode: 'of-percentage',
    precision: DEFAULT_PRECISION,
    ofPercentage: { p1: '', p2: '' },
    ofValue: { percent: '', value: '' },
    successive: {
      value: '',
      p1: '',
      p2: '',
      dir1: 'increase',
      dir2: 'increase',
    },
  };
}
