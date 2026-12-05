/**
 * Day Counter — calendar days between dates + working/custom exclusions.
 * Range: [from, to) exclusive end, or [from, to] when includeEndDate.
 * Working days use configurable weekdays; holidays ∩ custom dates dedupe once.
 */

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type DayCounterUnit = 'days' | 'weeks' | 'months' | 'years';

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

export const UNIT_OPTIONS: readonly {
  value: DayCounterUnit;
  label: string;
}[] = [
  { value: 'days', label: 'Days' },
  { value: 'weeks', label: 'Weeks' },
  { value: 'months', label: 'Months' },
  { value: 'years', label: 'Years' },
];

export const MODEL_NOTE =
  'Calendar days use date-only UTC ranges: exclusive = [From, To), inclusive = [From, To]. Years/months use exact calendar duration (shared Age engine), not days÷365. Working days follow the selected weekdays; Exclude weekends forces Saturday/Sunday off. Holidays and custom exclusions remove a day once when it would otherwise count as working.';

export const DISCLAIMER =
  'Educational day counter only—not payroll, SLA, or legal dating advice. Enter holidays yourself; no regional holiday dataset is applied automatically.';

export interface DayCounterInput {
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  unit: DayCounterUnit;
  workingDays: DayOfWeek[];
  excludeWeekends: boolean;
  excludeHolidays: boolean;
  holidays: string[];
  customExcludedDates: string[];
  workingOpen: boolean;
  customOpen: boolean;
  detailsOpen: boolean;
}

export interface DayCounterResult {
  fromDateIso: string;
  toDateIso: string;
  fromDateLabel: string;
  toDateLabel: string;
  includeEndDate: boolean;
  datesReversed: boolean;
  totalDays: number;
  exclusiveDays: number;
  inclusiveDays: number;
  completedWeeks: number;
  remainingDays: number;
  calendarYears: number;
  calendarMonths: number;
  calendarDaysRemainder: number;
  totalMonths: number;
  totalYears: number;
  workingDaysCount: number;
  weekendDays: number;
  holidayDays: number;
  customExcludedDays: number;
  workingWeeks: number;
  workingRemainderDays: number;
  resultValue: number;
  resultUnit: DayCounterUnit;
  resultLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DayCounterFieldErrors = {
  fromDate?: string;
  toDate?: string;
  holidays?: string;
  customExcludedDates?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(today = localTodayIso()): DayCounterInput {
  return {
    fromDate: today,
    toDate: today,
    includeEndDate: false,
    unit: 'days',
    workingDays: [...DEFAULT_WORKING_DAYS],
    excludeWeekends: true,
    excludeHolidays: true,
    holidays: [''],
    customExcludedDates: [''],
    workingOpen: false,
    customOpen: false,
    detailsOpen: false,
  };
}

export function createBlankInput(): DayCounterInput {
  return {
    fromDate: '',
    toDate: '',
    includeEndDate: false,
    unit: 'days',
    workingDays: [...DEFAULT_WORKING_DAYS],
    excludeWeekends: true,
    excludeHolidays: true,
    holidays: [''],
    customExcludedDates: [''],
    workingOpen: false,
    customOpen: false,
    detailsOpen: false,
  };
}
