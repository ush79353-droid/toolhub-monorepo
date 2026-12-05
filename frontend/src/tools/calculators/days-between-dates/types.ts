/**
 * Days Between Dates — exclusive/inclusive calendar-day span with unit display.
 * Signed To − From is preserved (inputs never swapped). Months/years use exact-age.
 */

export type DaysBetweenUnit = 'days' | 'weeks' | 'months' | 'years';

export type DaysBetweenDirection = 'forward' | 'backward' | 'same-day';

export const UNIT_OPTIONS: readonly {
  value: DaysBetweenUnit;
  label: string;
}[] = [
  { value: 'days', label: 'days' },
  { value: 'weeks', label: 'weeks' },
  { value: 'months', label: 'months' },
  { value: 'years', label: 'years' },
];

export const MODEL_NOTE =
  'Exclusive days = UTC calendar-day index (To − From). Inclusive adds ±1 day toward the same sign (same day → 1). Weeks = floor(|days|/7) with remainder days (sign preserved). Months/years use calendar exact-age borrow on the ordered span (not days÷30/365); include-end does not invent fractional months—it only adjusts the day/week totals.';

export const DISCLAIMER =
  'Educational calendar helper only—not payroll, SLA, or legal dating advice.';

export interface DaysBetweenDatesInput {
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  unit: DaysBetweenUnit;
}

export interface DaysBetweenDatesResult {
  signedDays: number;
  absoluteDays: number;
  exclusiveSignedDays: number;
  includeEndDate: boolean;
  unit: DaysBetweenUnit;
  direction: DaysBetweenDirection;
  convertedValue: number;
  completedWeeks: number;
  remainingDays: number;
  calendarYears: number;
  calendarMonths: number;
  calendarDaysRemainder: number;
  totalMonths: number;
  fromDateIso: string;
  toDateIso: string;
  fromLabel: string;
  toLabel: string;
  primaryLabel: string;
  countingLabel: string;
  directionLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DaysBetweenDatesFieldErrors = {
  form?: string;
  fromDate?: string;
  toDate?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  fromDate = localTodayIso()
): DaysBetweenDatesInput {
  return {
    fromDate,
    toDate: '',
    includeEndDate: false,
    unit: 'days',
  };
}

export function createBlankInput(): DaysBetweenDatesInput {
  return {
    fromDate: '',
    toDate: '',
    includeEndDate: false,
    unit: 'days',
  };
}
