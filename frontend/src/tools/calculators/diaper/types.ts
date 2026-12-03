import type { SupportedCurrency } from '@/tools/shared/currency';

export type AgeUnit = 'months' | 'years';
export type PeriodUnit = 'days' | 'weeks' | 'months';
export type WeightUnit = 'kg' | 'lb';

export type DiaperSize =
  | 'newborn'
  | 'size-1'
  | 'size-2'
  | 'size-3'
  | 'size-4'
  | 'size-5'
  | 'size-6'
  | 'size-7';

export type DiaperSizeSelection = DiaperSize | 'auto';

/** Approximate overlapping manufacturer-style ranges (kg). Configurable defaults. */
export const DIAPER_SIZE_RANGES: ReadonlyArray<{
  size: DiaperSize;
  label: string;
  minKg: number;
  maxKg: number | null;
  note: string;
}> = [
  {
    size: 'newborn',
    label: 'Newborn',
    minKg: 0,
    maxKg: 4.5,
    note: 'Up to ~4.5 kg',
  },
  {
    size: 'size-1',
    label: 'Size 1',
    minKg: 3.5,
    maxKg: 5.5,
    note: '~3.5–5.5 kg',
  },
  {
    size: 'size-2',
    label: 'Size 2',
    minKg: 5,
    maxKg: 8,
    note: '~5–8 kg',
  },
  {
    size: 'size-3',
    label: 'Size 3',
    minKg: 7,
    maxKg: 10,
    note: '~7–10 kg',
  },
  {
    size: 'size-4',
    label: 'Size 4',
    minKg: 9,
    maxKg: 14,
    note: '~9–14 kg',
  },
  {
    size: 'size-5',
    label: 'Size 5',
    minKg: 12,
    maxKg: 17,
    note: '~12–17 kg',
  },
  {
    size: 'size-6',
    label: 'Size 6',
    minKg: 15,
    maxKg: null,
    note: '~15+ kg',
  },
  {
    size: 'size-7',
    label: 'Size 7',
    minKg: 17,
    maxKg: null,
    note: 'Brand-dependent; often similar to Size 6+',
  },
];

/** Midpoint daily estimates from planning ranges (configurable). */
export const DAILY_USAGE_BY_AGE: ReadonlyArray<{
  maxMonthsExclusive: number;
  daily: number;
  rangeLabel: string;
}> = [
  { maxMonthsExclusive: 1, daily: 11, rangeLabel: '0–1 month · 10–12/day' },
  { maxMonthsExclusive: 4, daily: 9, rangeLabel: '1–4 months · 8–10/day' },
  { maxMonthsExclusive: 6, daily: 8, rangeLabel: '4–6 months · 7–9/day' },
  { maxMonthsExclusive: 12, daily: 7, rangeLabel: '6–12 months · 6–8/day' },
  { maxMonthsExclusive: 24, daily: 6, rangeLabel: '12–24 months · 5–7/day' },
  { maxMonthsExclusive: Infinity, daily: 5, rangeLabel: '24+ months · 4–6/day' },
];

export const AVG_DAYS_PER_MONTH = 30.4375;
export const LB_PER_KG = 2.20462262;

export const MODEL_NOTE =
  'Period days = days | weeks×7 | months×30.4375. Daily usage comes from age-band midpoints (or manual override). Total diapers = ceil(daily × days). Additional = max(0, total − inventory). Boxes = ceil(additional ÷ per box). Cost = boxes × cost/box. Size recommendation uses overlapping kg ranges—verify against your brand chart.';

export const DISCLAIMER =
  'Planning estimates only—not medical advice. Diaper sizing and usage vary by brand, baby, and care routine. Follow pediatric guidance for newborns and skin care.';

export interface DiaperInput {
  age: string;
  ageUnit: AgeUnit;
  period: string;
  periodUnit: PeriodUnit;
  availableDiapers: string;
  babyWeight: string;
  weightUnit: WeightUnit;
  diaperSize: DiaperSizeSelection;
  diapersPerBox: string;
  costPerBox: string;
  currency: SupportedCurrency;
  dailyUsageOverride: string;
}

export interface DiaperResult {
  normalizedAgeMonths: number;
  normalizedPeriodDays: number;
  normalizedWeightKg: number;
  recommendedDiaperSize: DiaperSize;
  recommendedSizeLabel: string;
  selectedSizeLabel: string;
  sizeMismatch: boolean;
  nearTransition: boolean;
  estimatedDailyUsage: number;
  dailyUsageSource: 'age-band' | 'override';
  totalEstimatedDiapers: number;
  availableDiapers: number;
  additionalDiapersRequired: number;
  diapersPerBox: number;
  boxesRequired: number;
  costPerBox: number | null;
  estimatedTotalCost: number | null;
  formattedTotalCost: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type DiaperFieldErrors = {
  form?: string;
  age?: string;
  period?: string;
  availableDiapers?: string;
  babyWeight?: string;
  diapersPerBox?: string;
  costPerBox?: string;
  dailyUsageOverride?: string;
};

export function createEmptyInput(): DiaperInput {
  return {
    age: '6',
    ageUnit: 'months',
    period: '7',
    periodUnit: 'days',
    availableDiapers: '0',
    babyWeight: '7',
    weightUnit: 'kg',
    diaperSize: 'auto',
    diapersPerBox: '40',
    costPerBox: '',
    currency: 'USD',
    dailyUsageOverride: '',
  };
}

export function createBlankInput(): DiaperInput {
  return {
    age: '',
    ageUnit: 'months',
    period: '',
    periodUnit: 'days',
    availableDiapers: '',
    babyWeight: '',
    weightUnit: 'kg',
    diaperSize: 'auto',
    diapersPerBox: '',
    costPerBox: '',
    currency: 'USD',
    dailyUsageOverride: '',
  };
}
