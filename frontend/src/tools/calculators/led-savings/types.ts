/**
 * LED Savings Calculator — LED vs conventional bulb TCO & break-even.
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type RegularBulbType = 'incandescent' | 'halogen' | 'cfl' | 'custom';
export type PeriodUnit = 'days' | 'months' | 'years' | 'hours';

/** Average-year month length used for month→day projections. */
export const DAYS_PER_AVG_MONTH = 365.2425 / 12;
export const DAYS_PER_YEAR = 365;
export const MAX_CALC_YEARS = 50;
export const MAX_BULBS = 10_000;
export const MAX_CUMULATIVE_POINTS = 120;

export const REGULAR_TYPE_LABELS: Record<RegularBulbType, string> = {
  incandescent: 'Incandescent',
  halogen: 'Halogen',
  cfl: 'CFL',
  custom: 'Custom',
};

/** Illustrative defaults only — not market claims. */
export const REGULAR_PRESETS: Record<
  Exclude<RegularBulbType, 'custom'>,
  { price: string; watts: string; lifetimeHours: string }
> = {
  incandescent: { price: '100', watts: '60', lifetimeHours: '1000' },
  halogen: { price: '150', watts: '40', lifetimeHours: '2000' },
  cfl: { price: '200', watts: '14', lifetimeHours: '8000' },
};

export const PERIOD_UNIT_LABELS: Record<PeriodUnit, string> = {
  days: 'Days',
  months: 'Months',
  years: 'Years',
  hours: 'Custom hours',
};

export interface LedSavingsInput {
  currency: SupportedCurrency;
  // LED
  ledPrice: string;
  ledWatts: string;
  ledLifetimeHours: string;
  ledLumens: string;
  // Regular
  regularType: RegularBulbType;
  regularPrice: string;
  regularWatts: string;
  regularLifetimeHours: string;
  regularLumens: string;
  // Usage
  electricityRate: string;
  hoursPerDay: string;
  numberOfBulbs: string;
  periodValue: string;
  periodUnit: PeriodUnit;
  // Optional emissions
  showEmissions: boolean;
  emissionsFactor: string;
  // Optional TOU (simple weighted rate — only if peak hours entered)
  showTou: boolean;
  peakRate: string;
  offPeakRate: string;
  peakHoursPerDay: string;
}

export interface BulbCostResult {
  energyKwh: number;
  electricityCost: number;
  bulbsPurchased: number;
  replacementCount: number;
  purchaseCost: number;
  totalCost: number;
  wattage: number;
  lifetimeHours: number;
  unitPrice: number;
  luminousEfficacy: number | null;
}

export interface CumulativePoint {
  hours: number;
  ledCost: number;
  regularCost: number;
  savings: number;
}

export interface ProjectionPoint {
  label: string;
  years: number;
  savings: number;
  ledTotal: number;
  regularTotal: number;
}

export interface LedSavingsBreakdown {
  totalHours: number;
  effectiveRate: number;
  numberOfBulbs: number;
  led: BulbCostResult;
  regular: BulbCostResult;
  energySavedKwh: number;
  moneySaved: number;
  annualEnergySavedKwh: number;
  annualMoneySaved: number;
  energySavingsPercent: number | null;
  costSavingsPercent: number | null;
  simpleBreakEvenHours: number | null;
  ownershipBreakEvenHours: number | null;
  breakEvenNote: string;
  avoidedEmissionsKg: number | null;
  annualAvoidedEmissionsKg: number | null;
  cumulative: CumulativePoint[];
  projections: ProjectionPoint[];
  chartEnergy: { label: string; value: number }[];
  chartCost: { label: string; value: number }[];
}

export interface LedSavingsResult {
  currency: SupportedCurrency;
  breakdown: LedSavingsBreakdown;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type LedSavingsFieldErrors = {
  form?: string;
  ledPrice?: string;
  ledWatts?: string;
  ledLifetimeHours?: string;
  ledLumens?: string;
  regularPrice?: string;
  regularWatts?: string;
  regularLifetimeHours?: string;
  regularLumens?: string;
  electricityRate?: string;
  hoursPerDay?: string;
  numberOfBulbs?: string;
  periodValue?: string;
  emissionsFactor?: string;
  peakRate?: string;
  offPeakRate?: string;
  peakHoursPerDay?: string;
};

export function createEmptyInput(): LedSavingsInput {
  return {
    currency: DEFAULT_CURRENCY,
    ledPrice: '500',
    ledWatts: '10',
    ledLifetimeHours: '25000',
    ledLumens: '',
    regularType: 'incandescent',
    regularPrice: '100',
    regularWatts: '60',
    regularLifetimeHours: '1000',
    regularLumens: '',
    electricityRate: '30',
    hoursPerDay: '6',
    numberOfBulbs: '1',
    periodValue: '5',
    periodUnit: 'years',
    showEmissions: false,
    emissionsFactor: '',
    showTou: false,
    peakRate: '',
    offPeakRate: '',
    peakHoursPerDay: '',
  };
}

export function createBlankInput(): LedSavingsInput {
  return {
    ...createEmptyInput(),
    ledPrice: '',
    ledWatts: '',
    ledLifetimeHours: '',
    ledLumens: '',
    regularPrice: '',
    regularWatts: '',
    regularLifetimeHours: '',
    regularLumens: '',
    electricityRate: '',
    hoursPerDay: '',
    numberOfBulbs: '',
    periodValue: '',
    emissionsFactor: '',
    peakRate: '',
    offPeakRate: '',
    peakHoursPerDay: '',
  };
}
