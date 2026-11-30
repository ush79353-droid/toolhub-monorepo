/**
 * Quit Smoking and Save Calculator — financial projections only.
 * Currency is denomination-only (no FX). Not medical or investment advice.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type ConsumptionUnit = 'day' | 'week' | 'month';
export type DurationUnit = 'days' | 'weeks' | 'months' | 'years';
export type ContributionSchedule = 'daily' | 'weekly' | 'monthly';
export type ChartView = 'total' | 'detailed';
export type ChartAxis = 'years' | 'months';

export const DAYS_PER_AVG_YEAR = 365.2425;
export const DAYS_PER_AVG_MONTH = DAYS_PER_AVG_YEAR / 12;

export const CONSUMPTION_UNIT_LABELS: Record<ConsumptionUnit, string> = {
  day: 'cigarettes/day',
  week: 'cigarettes/week',
  month: 'cigarettes/month',
};

export const DURATION_UNIT_LABELS: Record<DurationUnit, string> = {
  days: 'Days',
  weeks: 'Weeks',
  months: 'Months',
  years: 'Years',
};

export const SCHEDULE_LABELS: Record<ContributionSchedule, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
};

export interface SavingsGoal {
  id: string;
  label: string;
  amount: string;
}

export interface QuitSmokingInput {
  currency: SupportedCurrency;
  cigarettes: string;
  consumptionUnit: ConsumptionUnit;
  packSize: string;
  packCost: string;
  durationValue: string;
  durationUnit: DurationUnit;
  annualReturnPercent: string;
  contributionSchedule: ContributionSchedule;
  startingBalance: string;
  savingsAllocationPercent: string;
  showPriceIncrease: boolean;
  priceIncreasePercent: string;
  showInflation: boolean;
  inflationPercent: string;
  chartView: ChartView;
  chartAxis: ChartAxis;
  showQuitDate: boolean;
  quitDate: string;
  goals: SavingsGoal[];
}

export interface TimeSeriesPoint {
  label: string;
  day: number;
  smokingSpend: number;
  moneySaved: number;
  contributions: number;
  investmentBalance: number;
  investmentGrowth: number;
}

export interface GoalResult {
  id: string;
  label: string;
  amount: number;
  daysWithoutInvest: number | null;
  daysWithInvest: number | null;
}

export interface QuitSmokingBreakdown {
  cigarettesPerDay: number;
  packSize: number;
  packCost: number;
  packsPerDay: number;
  dailyCost: number;
  weeklyCost: number;
  monthlyCost: number;
  annualCost: number;
  annualCigarettes: number;
  annualPacks: number;
  durationDays: number;
  cigarettesAvoided: number;
  packsAvoided: number;
  moneySaved: number;
  allocatedToSavings: number;
  redirectedElsewhere: number;
  totalContributions: number;
  investmentGrowth: number;
  endingBalance: number;
  startingBalance: number;
  milestones: {
    label: string;
    days: number;
    moneySaved: number;
  }[];
  series: TimeSeriesPoint[];
  goals: GoalResult[];
  quitDaysElapsed: number | null;
  quitMoneySaved: number | null;
  quitCigarettesAvoided: number | null;
  chartSmoking: { label: string; value: number }[];
  chartSaved: { label: string; value: number }[];
  chartInvest: { label: string; value: number }[];
  chartCompare: { label: string; value: number }[];
}

export interface QuitSmokingResult {
  currency: SupportedCurrency;
  breakdown: QuitSmokingBreakdown;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type QuitSmokingFieldErrors = {
  form?: string;
  cigarettes?: string;
  packSize?: string;
  packCost?: string;
  durationValue?: string;
  annualReturnPercent?: string;
  startingBalance?: string;
  savingsAllocationPercent?: string;
  priceIncreasePercent?: string;
  inflationPercent?: string;
  quitDate?: string;
  goals?: string;
};

export function defaultGoals(): SavingsGoal[] {
  return [
    { id: 'emergency', label: 'Emergency fund', amount: '1000' },
    { id: 'vacation', label: 'Vacation', amount: '2000' },
    { id: 'laptop', label: 'New laptop', amount: '800' },
  ];
}

export function createEmptyInput(): QuitSmokingInput {
  return {
    currency: DEFAULT_CURRENCY,
    cigarettes: '20',
    consumptionUnit: 'day',
    packSize: '20',
    packCost: '10',
    durationValue: '30',
    durationUnit: 'years',
    annualReturnPercent: '4',
    contributionSchedule: 'monthly',
    startingBalance: '0',
    savingsAllocationPercent: '100',
    showPriceIncrease: false,
    priceIncreasePercent: '0',
    showInflation: false,
    inflationPercent: '0',
    chartView: 'total',
    chartAxis: 'years',
    showQuitDate: false,
    quitDate: '',
    goals: defaultGoals(),
  };
}

export function createBlankInput(): QuitSmokingInput {
  return {
    ...createEmptyInput(),
    cigarettes: '',
    packSize: '',
    packCost: '',
    durationValue: '',
    annualReturnPercent: '',
    startingBalance: '',
    savingsAllocationPercent: '',
    priceIncreasePercent: '',
    inflationPercent: '',
    quitDate: '',
    goals: defaultGoals().map((g) => ({ ...g, amount: '' })),
  };
}
