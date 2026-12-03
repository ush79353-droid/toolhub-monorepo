/**
 * Calendar Calculator — add/subtract years, months, weeks, days from a start date.
 * Years/months use calendar clamp (Jan 31 + 1 month → Feb 28/29). Weeks/days = ×7 / ×1 days.
 */

export type CalendarOperation = 'add' | 'subtract';

export const MAX_UNIT = 100_000;
export const MIN_ISO_YEAR = 1;
export const MAX_ISO_YEAR = 9999;

export const OPERATION_OPTIONS: readonly {
  value: CalendarOperation;
  label: string;
}[] = [
  { value: 'add', label: 'Add' },
  { value: 'subtract', label: 'Subtract' },
];

export const MODEL_NOTE =
  'Apply units in order: years → months → weeks → days. Years and months use calendar arithmetic with end-of-month clamp (Jan 31 + 1 month → last day of February). Weeks = 7 calendar days; days are exact calendar days. Date-only UTC math avoids timezone off-by-one.';

export const DISCLAIMER =
  'Educational Gregorian date arithmetic only—not a legal deadline or payroll calendar.';

export interface CalendarCalculatorInput {
  startDate: string;
  operation: CalendarOperation;
  years: string;
  months: string;
  weeks: string;
  days: string;
  detailsOpen: boolean;
}

export interface CalendarCalculatorResult {
  startDateIso: string;
  endDateIso: string;
  startDateLabel: string;
  endDateLabel: string;
  operation: CalendarOperation;
  years: number;
  months: number;
  weeks: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  weekRemainderDays: number;
  dayOfWeek: string;
  formattedDate: string;
  modelNote: string;
  disclaimer: string;
}

export type CalendarFieldErrors = {
  startDate?: string;
  years?: string;
  months?: string;
  weeks?: string;
  days?: string;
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
): CalendarCalculatorInput {
  return {
    startDate: today,
    operation: 'add',
    years: '0',
    months: '0',
    weeks: '0',
    days: '0',
    detailsOpen: true,
  };
}

export function createBlankInput(
  today = localTodayIso()
): CalendarCalculatorInput {
  return {
    startDate: '',
    operation: 'add',
    years: '',
    months: '',
    weeks: '',
    days: '',
    detailsOpen: true,
  };
}
