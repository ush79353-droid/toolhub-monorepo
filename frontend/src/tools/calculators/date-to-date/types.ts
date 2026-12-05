/**
 * Date To Date Calculator — calendar duration between two dates + day totals.
 * Y/M/D via Age engine; hours/minutes = day-count × 24 / 1440. Feb 29 leap-day counting documented.
 */

export const MODEL_NOTE =
  'Calendar duration uses exact years/months/days (shared Age Calculator arithmetic), not days÷365. Exclusive total days are the date-only UTC difference; Include end date adds +1 to day-based totals only (hours/minutes follow that day count). Leap days count February 29 dates inside the selected day interval.';

export const DISCLAIMER =
  'Educational Gregorian date difference only—not legal, payroll, or medical dating advice.';

export interface DateToDateInput {
  startDate: string;
  endDate: string;
  includeEndDate: boolean;
  moreOpen: boolean;
}

export interface DateToDateResult {
  startDateIso: string;
  endDateIso: string;
  startDateLabel: string;
  endDateLabel: string;
  years: number;
  months: number;
  days: number;
  totalDays: number;
  inclusiveDays: number;
  exclusiveDays: number;
  totalWeeks: number;
  remainingDays: number;
  totalMonths: number;
  totalYears: number;
  totalHours: number;
  totalMinutes: number;
  startWeekday: string;
  endWeekday: string;
  startMonth: string;
  endMonth: string;
  leapDays: number;
  crossesLeapYear: boolean;
  datesReversed: boolean;
  includeEndDate: boolean;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DateToDateFieldErrors = {
  startDate?: string;
  endDate?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  today = localTodayIso()
): DateToDateInput {
  return {
    startDate: today,
    endDate: today,
    includeEndDate: false,
    moreOpen: false,
  };
}

export function createBlankInput(): DateToDateInput {
  return {
    startDate: '',
    endDate: '',
    includeEndDate: false,
    moreOpen: false,
  };
}
