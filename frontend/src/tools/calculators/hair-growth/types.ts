/**
 * Hair Growth Calculator — estimate length over time / time to target.
 * Illustrative rates only; not medical predictions or guaranteed results.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type TimeUnit = 'day' | 'week' | 'month' | 'year';

export type RateUnit =
  | 'mm/day'
  | 'mm/week'
  | 'mm/month'
  | 'cm/month'
  | 'cm/year'
  | 'in/month'
  | 'in/year';

export const LENGTH_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
] as const;

export const TIME_UNITS: readonly TimeUnit[] = [
  'day',
  'week',
  'month',
  'year',
] as const;

export const RATE_UNITS: readonly RateUnit[] = [
  'mm/day',
  'mm/week',
  'mm/month',
  'cm/month',
  'cm/year',
  'in/month',
  'in/year',
] as const;

export const MM_PER_CM = 10;
export const CM_PER_M = 100;
export const CM_PER_INCH = 2.54;
export const INCH_PER_FOOT = 12;
export const DAYS_PER_WEEK = 7;
export const DAYS_PER_AVG_MONTH = 365.2425 / 12;
export const DAYS_PER_AVG_YEAR = 365.2425;

/** Illustrative default — not a universal biological constant. */
export const DEFAULT_RATE_CM_PER_MONTH = 1;

export const MODEL_NOTE =
  'Estimates use a constant growth rate you enter. Real growth varies by genetics, age, health, breakage, and retention. Average-month/year conversions use 30.436875 / 365.2425 days. Results are approximate planning figures—not medical predictions or guarantees.';

export const DISCLAIMER =
  'Independent Omega Calculators estimate only. Not dermatological advice. Measuring your own growth over time beats relying on illustrative averages.';

export const TIMELINE_MONTHS = [0, 1, 3, 6, 9, 12, 18, 24] as const;

export interface TimelinePoint {
  elapsedMonths: number;
  elapsedDays: number;
  estimatedLengthCm: number;
}

export interface HairGrowthInput {
  detailsOpen: boolean;
  lengthOpen: boolean;
  haircutOpen: boolean;

  growthRate: string;
  rateUnit: RateUnit;

  duration: string;
  durationUnit: TimeUnit;

  currentLength: string;
  currentUnit: LengthUnit;
  targetLength: string;
  targetUnit: LengthUnit;
  displayUnit: LengthUnit;

  startDate: string;

  haircutEnabled: boolean;
  haircutInterval: string;
  haircutIntervalUnit: TimeUnit;
  lengthRemovedPerCut: string;
  haircutLengthUnit: LengthUnit;
}

export interface HairGrowthResult {
  estimatedGrowthCm: number;
  estimatedFinalLengthCm: number;
  remainingGrowthCm: number | null;
  targetAlreadyReached: boolean;
  estimatedTimeToTargetDays: number | null;
  estimatedTimeToTargetMonths: number | null;
  estimatedTargetDate: string | null;
  netGrowthAfterHaircutsCm: number | null;
  estimatedFinalAfterHaircutsCm: number | null;
  haircutCount: number | null;
  dailyGrowthCm: number;
  weeklyGrowthCm: number;
  monthlyGrowthCm: number;
  annualGrowthCm: number;
  timeline: TimelinePoint[];
  comparison: {
    slowerMonthlyCm: number;
    selectedMonthlyCm: number;
    fasterMonthlyCm: number;
  };
  recommendations: string[];
  modelNote: string;
  disclaimer: string;
  displayUnit: LengthUnit;
}

export type HairGrowthFieldErrors = Partial<
  Record<keyof HairGrowthInput | 'form' | 'target', string>
>;

export function createEmptyInput(): HairGrowthInput {
  return {
    detailsOpen: true,
    lengthOpen: true,
    haircutOpen: false,
    growthRate: '1',
    rateUnit: 'cm/month',
    duration: '6',
    durationUnit: 'month',
    currentLength: '10',
    currentUnit: 'cm',
    targetLength: '25',
    targetUnit: 'cm',
    displayUnit: 'cm',
    startDate: '',
    haircutEnabled: false,
    haircutInterval: '8',
    haircutIntervalUnit: 'week',
    lengthRemovedPerCut: '1',
    haircutLengthUnit: 'cm',
  };
}

export function createBlankInput(): HairGrowthInput {
  const e = createEmptyInput();
  return {
    ...e,
    growthRate: '',
    duration: '',
    currentLength: '',
    targetLength: '',
    startDate: '',
    haircutInterval: '',
    lengthRemovedPerCut: '',
  };
}

export const EXAMPLE_PATCH: Partial<HairGrowthInput> = {
  growthRate: '1',
  rateUnit: 'cm/month',
  duration: '6',
  durationUnit: 'month',
  currentLength: '10',
  currentUnit: 'cm',
  targetLength: '25',
  targetUnit: 'cm',
  displayUnit: 'cm',
  startDate: '2024-01-01',
};
