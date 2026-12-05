/**
 * Add Days Calculator — arbitrary signed day durations (not a fixed N-day tool),
 * forward/reverse/difference, include-end, Day Counter–style working/custom exclusions.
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
  { value: 'days', label: 'days' },
  { value: 'weeks', label: 'weeks' },
  { value: 'months', label: 'months' },
  { value: 'years', label: 'years' },
];

export const MODEL_NOTE =
  'Exclusive end: elapsed days = To − From. Inclusive end counts both endpoints (+1). Forward applies the signed duration from From (negative subtracts). Inclusive day offsets use |N|−1 with the same sign; zero duration stays on the same civil date. Months/years use calendar arithmetic with end-of-month clamp. Working days use selected weekdays; holidays/custom exclusions remove a working day once. No regional holiday dataset is loaded.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal deadline, payroll, or contractual advice. Confirm critical dates independently.';

export interface AddDaysInput {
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

export interface AddDaysResult {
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

export type AddDaysFieldErrors = {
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

/** Default: empty dates, 0 days (zero is a valid duration). */
export function createEmptyInput(): AddDaysInput {
  return {
    amount: '0',
    unit: 'days',
    fromDate: '',
    toDate: '',
    includeEndDate: false,
    lastEdited: 'from',
    ...workingDefaults(),
  };
}

export function createBlankInput(): AddDaysInput {
  return {
    ...createEmptyInput(),
    amount: '',
  };
}
