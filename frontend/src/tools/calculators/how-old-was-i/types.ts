/**
 * How Old Was I Calculator — historical age on a selected date.
 * Exact-age Y/M/D borrow; optional total months / weeks / days.
 * Feb 29 anniversaries → March 1 in non-leap years (shared Age Calculator).
 */

export type ResultFormat = 'ymd' | 'months' | 'weeks' | 'days';

export const FORMAT_OPTIONS: readonly {
  value: ResultFormat;
  label: string;
}[] = [
  { value: 'ymd', label: 'Years / Months / Days' },
  { value: 'months', label: 'Total Months' },
  { value: 'weeks', label: 'Total Weeks' },
  { value: 'days', label: 'Total Days' },
];

export const MODEL_NOTE =
  'Age uses calendar exact-age borrow (years/months/days). Total days = exclusive UTC calendar span. Weeks = floor(days÷7). Total months = years×12 + months. Feb 29 birthdays observe March 1 in non-leap years.';

export const DISCLAIMER =
  'Educational historical-age helper only—not legal age verification or medical advice.';

export interface HowOldWasIInput {
  dateOfBirth: string;
  calculateOn: string;
  format: ResultFormat;
}

export interface HowOldWasIResult {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalDays: number;
  completeWeeks: number;
  remainingDays: number;
  format: ResultFormat;
  primaryLabel: string;
  exactAgeLabel: string;
  birthDateLabel: string;
  calculateOnLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type HowOldWasIFieldErrors = {
  form?: string;
  dateOfBirth?: string;
  calculateOn?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  calculateOn = localTodayIso()
): HowOldWasIInput {
  return {
    dateOfBirth: '',
    calculateOn,
    format: 'ymd',
  };
}

export function createBlankInput(): HowOldWasIInput {
  return {
    dateOfBirth: '',
    calculateOn: '',
    format: 'ymd',
  };
}
