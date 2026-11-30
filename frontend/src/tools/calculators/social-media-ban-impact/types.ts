/**
 * Social Media Ban Impact Calculator — usage → recoverable time.
 * Optional money valuation is denomination-only (No FX).
 * Does not predict earnings, productivity gains, or economic growth.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export const REFERENCE_YEAR_DAYS = 365;
export const MAX_DAILY_HOURS = 24;

export type CalculatorMode = 'personal' | 'group';
export type DailyUnit = 'hours' | 'minutes';
export type PeriodKind = 'week' | 'month' | 'year' | 'custom';

export const MONEY_CURRENCIES: readonly SupportedCurrency[] = [
  'USD',
  'PKR',
  'EUR',
  'GBP',
  'INR',
];

export const PRESET_PLATFORMS = [
  'TikTok',
  'Snapchat',
  'YouTube',
  'Instagram',
  'Facebook',
  'X / Twitter',
  'Reddit',
  'Other',
] as const;

export const AGE_GROUPS = [
  'Under 13',
  '13–17',
  '18–24',
  '25–34',
  '35–44',
  '45–54',
  '55–64',
  '65+',
] as const;

export interface PlatformRow {
  id: string;
  name: string;
  dailyValue: string;
}

export interface SocialMediaBanImpactInput {
  mode: CalculatorMode;
  platforms: PlatformRow[];
  usePlatformBreakdown: boolean;
  dailyUsage: string;
  dailyUnit: DailyUnit;
  daysUsedPerWeek: string;
  reductionPercent: string;
  periodKind: PeriodKind;
  customDays: string;
  workingHoursPerDay: string;
  showValuation: boolean;
  age: string;
  ageGroup: string;
  hourlyValue: string;
  reallocationPercent: string;
  currency: SupportedCurrency;
  groupSize: string;
}

export interface PlatformShare {
  name: string;
  dailyHours: number;
  percent: number;
}

export interface SocialMediaBanImpactResult {
  mode: CalculatorMode;
  totalDailyHours: number;
  weeklyHours: number;
  periodHours: number;
  periodLabel: string;
  annualHours: number;
  monthlyHours: number;
  recoverablePeriodHours: number;
  recoverableAnnualHours: number;
  remainingAnnualHours: number;
  reducedDailyHours: number;
  equivalentDays: number;
  equivalentWorkdays: number;
  reductionPercent: number;
  daysUsedPerWeek: number;
  workingHoursPerDay: number;
  platforms: PlatformShare[];
  valuedHours: number | null;
  hypotheticalTimeValue: number | null;
  currency: SupportedCurrency;
  groupSize: number;
  groupRecoverableAnnualHours: number | null;
  interpretation: string;
  disclaimer: string;
}

export type SocialMediaBanImpactFieldErrors = Partial<
  Record<string, string> & { form?: string }
>;

let platformSeq = 0;
export function newPlatformId(): string {
  platformSeq += 1;
  return `p${platformSeq}`;
}

export function createEmptyInput(): SocialMediaBanImpactInput {
  return {
    mode: 'personal',
    platforms: [
      { id: newPlatformId(), name: 'TikTok', dailyValue: '' },
      { id: newPlatformId(), name: 'Instagram', dailyValue: '' },
    ],
    usePlatformBreakdown: false,
    dailyUsage: '3',
    dailyUnit: 'hours',
    daysUsedPerWeek: '7',
    reductionPercent: '60',
    periodKind: 'year',
    customDays: '365',
    workingHoursPerDay: '8',
    showValuation: false,
    age: '',
    ageGroup: '',
    hourlyValue: '',
    reallocationPercent: '50',
    currency: DEFAULT_CURRENCY,
    groupSize: '100',
  };
}

export function createBlankInput(): SocialMediaBanImpactInput {
  return {
    ...createEmptyInput(),
    dailyUsage: '',
    reductionPercent: '',
    daysUsedPerWeek: '',
    platforms: [{ id: newPlatformId(), name: 'TikTok', dailyValue: '' }],
    groupSize: '',
  };
}

export const EXAMPLE_PRESETS = [
  {
    id: 'exA',
    label: '100% of 2h',
    dailyUsage: '2',
    daysUsedPerWeek: '7',
    reductionPercent: '100',
    mode: 'personal' as const,
  },
  {
    id: 'exB',
    label: '50% of 4h',
    dailyUsage: '4',
    daysUsedPerWeek: '7',
    reductionPercent: '50',
    mode: 'personal' as const,
  },
  {
    id: 'exC',
    label: '60% of 3h',
    dailyUsage: '3',
    daysUsedPerWeek: '7',
    reductionPercent: '60',
    mode: 'personal' as const,
  },
  {
    id: 'exD',
    label: 'Weekdays 50%',
    dailyUsage: '2',
    daysUsedPerWeek: '5',
    reductionPercent: '50',
    mode: 'personal' as const,
  },
  {
    id: 'exE',
    label: '0% reduction',
    dailyUsage: '3',
    daysUsedPerWeek: '7',
    reductionPercent: '0',
    mode: 'personal' as const,
  },
  {
    id: 'exF',
    label: 'No usage',
    dailyUsage: '0',
    daysUsedPerWeek: '7',
    reductionPercent: '100',
    mode: 'personal' as const,
  },
] as const;

export const VALUE_DISCLAIMER =
  'This is an illustrative valuation of time, not a prediction of earnings, cost savings, productivity improvement, or economic growth.';

export const TIME_DISCLAIMER =
  'Actual time recovered depends on usage habits, substitutions between platforms, and whether reduced screen time is replaced by other activities.';
