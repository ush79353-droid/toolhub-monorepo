/**
 * Time Percentage Calculator — first duration as % of second (normalized to seconds).
 */

export type TimeUnit =
  | 'seconds'
  | 'minutes'
  | 'hours'
  | 'days'
  | 'weeks'
  | 'months'
  | 'years';

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const TIME_UNITS: readonly {
  id: TimeUnit;
  label: string;
}[] = [
  { id: 'seconds', label: 'Seconds' },
  { id: 'minutes', label: 'Minutes' },
  { id: 'hours', label: 'Hours' },
  { id: 'days', label: 'Days' },
  { id: 'weeks', label: 'Weeks' },
  { id: 'months', label: 'Months (30 days)' },
  { id: 'years', label: 'Years (365 days)' },
] as const;

export const MODEL_NOTE =
  'Time % = (first duration ÷ second duration) × 100 after converting both to seconds. Months = 30 days; years = 365 days.';

export const DISCLAIMER =
  'Month/year conversions use fixed 30-day months and 365-day years — not calendar-aware.';

export interface TimePercentageInput {
  firstAmount: string;
  firstUnit: TimeUnit;
  secondAmount: string;
  secondUnit: TimeUnit;
  precision: DecimalPrecision;
}

export interface TimePercentageResult {
  percentage: number;
  firstSeconds: number;
  secondSeconds: number;
  formattedPrimary: string;
  formattedFirstSeconds: string;
  formattedSecondSeconds: string;
  firstLabel: string;
  secondLabel: string;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type TimePercentageFieldErrors = {
  form?: string;
  firstAmount?: string;
  secondAmount?: string;
};

export function createDefaultInput(): TimePercentageInput {
  return {
    firstAmount: '2',
    firstUnit: 'hours',
    secondAmount: '8',
    secondUnit: 'hours',
    precision: DEFAULT_PRECISION,
  };
}

export function createBlankInput(): TimePercentageInput {
  return {
    firstAmount: '',
    firstUnit: 'hours',
    secondAmount: '',
    secondUnit: 'hours',
    precision: DEFAULT_PRECISION,
  };
}
