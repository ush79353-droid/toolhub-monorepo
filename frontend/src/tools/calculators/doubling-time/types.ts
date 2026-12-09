/**
 * Doubling Time Calculator — discrete / continuous exponential growth.
 */

export type CalcMode = 'doubling-time' | 'growth-rate';
export type GrowthModel = 'discrete' | 'continuous';
export type GrowthPeriod =
  | 'year'
  | 'month'
  | 'week'
  | 'day'
  | 'quarter'
  | 'period';

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const MODE_OPTIONS = [
  { id: 'doubling-time' as const, label: 'Calculate doubling time' },
  { id: 'growth-rate' as const, label: 'Calculate growth rate' },
] as const;

export const MODEL_OPTIONS = [
  { id: 'discrete' as const, label: 'Discrete compounding' },
  { id: 'continuous' as const, label: 'Continuous growth' },
] as const;

export const PERIOD_OPTIONS = [
  { id: 'year' as const, label: '% per year', unit: 'years' },
  { id: 'month' as const, label: '% per month', unit: 'months' },
  { id: 'week' as const, label: '% per week', unit: 'weeks' },
  { id: 'day' as const, label: '% per day', unit: 'days' },
  { id: 'quarter' as const, label: '% per quarter', unit: 'quarters' },
  { id: 'period' as const, label: '% per period', unit: 'periods' },
] as const;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODEL_NOTE =
  'Discrete: t = ln(2) / ln(1+r). Continuous: t = ln(2) / r. Reverse discrete: r = 2^(1/t) − 1. Rate r is a decimal per selected period.';

export const DISCLAIMER =
  'Assumes a constant growth rate. Real populations, markets, and cultures often change rates over time — treat results as model estimates.';

export interface DoublingTimeInput {
  mode: CalcMode;
  model: GrowthModel;
  period: GrowthPeriod;
  /** Growth rate in percent (e.g. 8 for 8%). */
  growthRatePercent: string;
  /** Doubling time in periods. */
  doublingTime: string;
  /** Starting amount for projection / chart. */
  initialAmount: string;
  precision: DecimalPrecision;
  showChart: boolean;
}

export interface ProjectionPoint {
  time: number;
  amount: number;
}

export interface DoublingTimeResult {
  mode: CalcMode;
  model: GrowthModel;
  period: GrowthPeriod;
  periodUnit: string;
  growthRateDecimal: number;
  growthRatePercent: number;
  formattedGrowthRatePercent: string;
  doublingTime: number;
  formattedDoublingTime: string;
  initialAmount: number;
  amountAtDouble: number;
  projections: readonly ProjectionPoint[];
  chartPoints: readonly ProjectionPoint[];
  steps: readonly string[];
  explanation: string;
}

export type DoublingTimeFieldErrors = {
  form?: string;
  growthRatePercent?: string;
  doublingTime?: string;
  initialAmount?: string;
};

export function periodUnit(period: GrowthPeriod): string {
  return PERIOD_OPTIONS.find((p) => p.id === period)?.unit ?? 'periods';
}

export function createDefaultInput(): DoublingTimeInput {
  return {
    mode: 'doubling-time',
    model: 'discrete',
    period: 'year',
    growthRatePercent: '8',
    doublingTime: '',
    initialAmount: '100',
    precision: DEFAULT_PRECISION,
    showChart: true,
  };
}

export function createBlankInput(
  mode: CalcMode = 'doubling-time',
): DoublingTimeInput {
  return {
    mode,
    model: 'discrete',
    period: 'year',
    growthRatePercent: '',
    doublingTime: '',
    initialAmount: '100',
    precision: DEFAULT_PRECISION,
    showChart: true,
  };
}
