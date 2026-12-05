/**
 * 6 Month Calculator — calendar-month forward/reverse/difference with include-end
 * counting, plus Day Counter–style working/custom exclusions on the resulting span.
 * Six months means calendar months (clamped), never a fixed 180-day approximation.
 */

export type TimeUnit = 'days' | 'weeks' | 'months' | 'years';
export type EditFocus = 'from' | 'to' | 'amount' | 'both';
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
  { value: 'months', label: 'months' },
  { value: 'days', label: 'days' },
  { value: 'weeks', label: 'weeks' },
  { value: 'years', label: 'years' },
];

export const MODEL_NOTE =
  'Default duration is six calendar months via end-of-month–clamped month arithmetic (not 180 days). Exclusive end: elapsed days = To − From. Inclusive end counts both endpoints for day totals only; month offsets still use calendar months then shift by one day when inclusive. Working days follow selected weekdays; holidays/custom exclusions remove a working day once. No regional holiday dataset is loaded.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal deadline, medical, employment, or contractual advice. Official periods may use different counting rules.';

export interface SixMonthInput {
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

export interface SixMonthResult {
  startDate: string;
  endDate: string;
  amount: number;
  unit: TimeUnit;
  includeEndDate: boolean;
  calculationMode: 'forward' | 'reverse' | 'difference';
  resultDate: string;
  resultLong: string;
  resultHeadline: string;
  appliedDayOffset: number | null;
  calendarMonths: number;
  remainingDays: number;
  totalCalendarDays: number;
  exclusiveDays: number;
  inclusiveDays: number;
  workingDaysCount: number;
  weekendDays: number;
  holidayDays: number;
  customExcludedDays: number;
  matchesSelectedDuration: boolean | null;
  modelNote: string;
  disclaimer: string;
}

export type SixMonthFieldErrors = {
  form?: string;
  amount?: string;
  fromDate?: string;
  toDate?: string;
  holidays?: string;
  customExcludedDates?: string;
};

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

export function createEmptyInput(): SixMonthInput {
  return {
    amount: '6',
    unit: 'months',
    fromDate: '',
    toDate: '',
    includeEndDate: false,
    lastEdited: 'from',
    ...workingDefaults(),
  };
}

export function createBlankInput(): SixMonthInput {
  return {
    ...createEmptyInput(),
    amount: '',
  };
}
