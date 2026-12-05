/**
 * Cost per Minute Calculator — total cost ÷ duration (normalized to minutes).
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type DurationUnit = 'sec' | 'min' | 'hr' | 'day';

export const DURATION_UNITS: { value: DurationUnit; label: string }[] = [
  { value: 'sec', label: 'sec' },
  { value: 'min', label: 'min' },
  { value: 'hr', label: 'hr' },
  { value: 'day', label: 'day' },
];

export const DEFAULT_CURRENCY: SupportedCurrency = 'PKR';

export const MODEL_NOTE =
  'Cost per minute = total cost ÷ duration in minutes. Seconds, hours, and days convert with 60 / 3600 / 86,400 seconds per unit. The result card shows cost per the duration unit you selected.';

export const DISCLAIMER =
  'Educational time-cost helper only. Does not include taxes or fees unless you include them in the total cost.';

export interface CostPerMinuteInput {
  duration: string;
  durationUnit: DurationUnit;
  cost: string;
  currency: SupportedCurrency;
}

export interface CostPerMinuteResult {
  duration: number;
  durationUnit: DurationUnit;
  durationInMinutes: number;
  durationInSeconds: number;
  cost: number;
  currency: SupportedCurrency;
  /** Cost ÷ duration in minutes. */
  costPerMinute: number;
  /** Cost ÷ duration in the selected unit (displayed rate). */
  costPerSelectedUnit: number;
  modelNote: string;
  disclaimer: string;
}

export type CostPerMinuteFieldErrors = {
  form?: string;
  duration?: string;
  cost?: string;
};

/** Worked example: PKR 40 / 60 min ≈ 0.6667 per minute. */
export function createEmptyInput(): CostPerMinuteInput {
  return {
    duration: '60',
    durationUnit: 'min',
    cost: '40',
    currency: DEFAULT_CURRENCY,
  };
}

export function createBlankInput(): CostPerMinuteInput {
  return {
    duration: '',
    durationUnit: 'min',
    cost: '',
    currency: DEFAULT_CURRENCY,
  };
}
