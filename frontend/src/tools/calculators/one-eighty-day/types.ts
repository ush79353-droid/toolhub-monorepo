/**
 * 180 Day Calculator — duration forward/reverse with include-end counting,
 * plus Day Counter–style working/custom exclusions on the resulting span.
 */

export type TimeUnit = 'days' | 'weeks' | 'months' | 'years';
export type EditFocus = 'from' | 'to' | 'amount';
export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export const MAX_EXCLUSIONS = 50;

export const ALL_DAYS: readonly DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

export const DEFAULT_WORKING_DAYS: readonly DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
] as const;

export const TIME_UNIT_OPTIONS: readonly {
  value: TimeUnit;
  label: string;
}[] = [
  { value: 'days', label: 'days' },
  { value: 'weeks', label: 'weeks' },
  { value: 'months', label: 'months' },
  { value: 'years', label: 'years' },
];

export const MODEL_NOTE =
  'Exclusive end: To is excluded (elapsed days = To − From). Inclusive end: To is counted (+1). Forward exclusive adds N calendar days; inclusive adds N−1 so the inclusive span length equals N. Months/years use calendar arithmetic with end-of-month clamp. Working days use selected weekdays; holidays and custom exclusions remove a working day once. No regional holiday dataset is loaded.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal deadline, payroll, or contractual advice. Confirm critical dates independently.';

export interface OneEightyDayInput {
  amount: string;
  unit: TimeUnit;
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  lastEdited: EditFocus;
  workingDays: DayOfWeek[];
  excludeWeekends: boolean;
  excludeHolidays: boolean;
  holidays: string[];
  customExcludedDates: string[];
  workingOpen: boolean;
  customOpen: boolean;
}

export interface OneEightyDayResult {
  startDate: string;
  endDate: string;
  amount: number;
  unit: TimeUnit;
  includeEndDate: boolean;
  calculationMode: 'forward' | 'reverse' | 'date-difference';
  resultDate: string;
  resultLong: string;
  appliedDayOffset: number | null;
  totalCalendarDays: number;
  exclusiveDays: number;
  inclusiveDays: number;
  workingDaysCount: number;
  weekendDays: number;
  holidayDays: number;
  customExcludedDays: number;
  modelNote: string;
  disclaimer: string;
}

export type OneEightyDayFieldErrors = {
  form?: string;
  amount?: string;
  fromDate?: string;
  toDate?: string;
  holidays?: string;
  customExcludedDates?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${m}-${d}`;
}

function workingDefaults() {
  return {
    workingDays: [...DEFAULT_WORKING_DAYS] as DayOfWeek[],
    excludeWeekends: true,
    excludeHolidays: true,
    holidays: [''],
    customExcludedDates: [''],
    workingOpen: false,
    customOpen: false,
  };
}

export function createEmptyInput(fromDate = '2026-01-01'): OneEightyDayInput {
  return {
    amount: '180',
    unit: 'days',
    fromDate,
    toDate: '',
    includeEndDate: false,
    lastEdited: 'from',
    ...workingDefaults(),
  };
}

export function createBlankInput(): OneEightyDayInput {
  return {
    ...createEmptyInput(''),
    amount: '',
    fromDate: '',
    toDate: '',
  };
}
