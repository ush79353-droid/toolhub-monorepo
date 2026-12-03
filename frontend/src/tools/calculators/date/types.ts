/**
 * Date Calculator — add/subtract Y/M/W/D, day offsets, and duration between dates.
 * Reuses Calendar month-clamp + Age exact duration + Business Days include-end day counts.
 */

export type DateOperation = 'add' | 'subtract';
export type DateCalcMode = 'add-subtract' | 'difference' | 'days';

export const MAX_UNIT = 100_000;

export const MODE_OPTIONS: readonly { value: DateCalcMode; label: string }[] = [
  { value: 'add-subtract', label: 'Add or subtract time' },
  { value: 'difference', label: 'Duration between dates' },
  { value: 'days', label: 'Add or subtract days' },
];

export const OPERATION_OPTIONS: readonly {
  value: DateOperation;
  label: string;
}[] = [
  { value: 'add', label: 'Add' },
  { value: 'subtract', label: 'Subtract' },
];

export const MODEL_NOTE =
  'Add/subtract applies years → months → weeks → days with end-of-month clamp (Jan 31 + 1 month → Feb 28/29; Feb 29 + 1 year → Feb 28 in non-leap years). Duration mode uses calendar Y/M/D (not days÷365). Total hours/minutes = calendar days × 24 / 1,440 (date-only midnight convention). Include end date adds one calendar day to day-based totals only.';

export const DISCLAIMER =
  'Educational Gregorian date arithmetic only—not legal deadlines, payroll, or medical dating advice.';

export interface DateCalculatorInput {
  mode: DateCalcMode;
  startDate: string;
  endDate: string;
  operation: DateOperation;
  years: string;
  months: string;
  weeks: string;
  days: string;
  daysOnly: string;
  includeEndDate: boolean;
  detailsOpen: boolean;
}

export interface DateCalculatorResult {
  mode: DateCalcMode;
  startDateIso: string;
  startDateLabel: string;
  startWeekday: string;
  resultingDateIso?: string;
  resultingDateLabel?: string;
  resultingWeekday?: string;
  endDateIso?: string;
  endDateLabel?: string;
  endWeekday?: string;
  operation?: DateOperation;
  years: number;
  months: number;
  weeks: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalMonths: number;
  totalHours: number;
  totalMinutes: number;
  includeEndDate: boolean;
  crossesYearBoundary: boolean;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DateFieldErrors = {
  startDate?: string;
  endDate?: string;
  years?: string;
  months?: string;
  weeks?: string;
  days?: string;
  daysOnly?: string;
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
): DateCalculatorInput {
  return {
    mode: 'add-subtract',
    startDate: today,
    endDate: today,
    operation: 'add',
    years: '0',
    months: '0',
    weeks: '0',
    days: '0',
    daysOnly: '30',
    includeEndDate: false,
    detailsOpen: true,
  };
}

export function createBlankInput(
  today = localTodayIso()
): DateCalculatorInput {
  return {
    mode: 'add-subtract',
    startDate: '',
    endDate: '',
    operation: 'add',
    years: '',
    months: '',
    weeks: '',
    days: '',
    daysOnly: '',
    includeEndDate: false,
    detailsOpen: true,
  };
}
