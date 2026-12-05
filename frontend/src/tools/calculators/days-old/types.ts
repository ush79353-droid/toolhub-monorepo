/**
 * Days Old Calculator — age from DOB to current/as-of date with unit selector.
 * Exclusive calendar days (birth day = day zero). Months/years via exact-age.
 */

export type DaysOldUnit = 'days' | 'weeks' | 'months' | 'years';

export const UNIT_OPTIONS: readonly {
  value: DaysOldUnit;
  label: string;
}[] = [
  { value: 'days', label: 'days' },
  { value: 'weeks', label: 'weeks' },
  { value: 'months', label: 'months' },
  { value: 'years', label: 'years' },
];

export const MODEL_NOTE =
  'Exact days = exclusive UTC calendar-day span (Current − DOB; same day → 0). Weeks = floor(days÷7) with remainder days. Months = completed calendar months (years×12 + months) via exact-age borrow—not days÷30. Years = completed calendar years. Feb 29 anniversaries follow the shared Age Calculator March 1 convention in non-leap years. Approximate 365.25-year methods in the article are estimates only.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification or medical advice.';

export interface DaysOldInput {
  dateOfBirth: string;
  currentDate: string;
  unit: DaysOldUnit;
}

export interface DaysOldResult {
  totalDays: number;
  completeWeeks: number;
  remainingDays: number;
  calendarMonths: number;
  totalMonths: number;
  calendarYears: number;
  calendarDaysRemainder: number;
  selectedValue: number;
  unit: DaysOldUnit;
  primaryLabel: string;
  exactAgeLabel: string;
  birthDateLabel: string;
  currentDateLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DaysOldFieldErrors = {
  form?: string;
  dateOfBirth?: string;
  currentDate?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  currentDate = localTodayIso()
): DaysOldInput {
  return {
    dateOfBirth: '',
    currentDate,
    unit: 'days',
  };
}

export function createBlankInput(): DaysOldInput {
  return {
    dateOfBirth: '',
    currentDate: '',
    unit: 'days',
  };
}
