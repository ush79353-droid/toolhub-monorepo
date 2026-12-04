/**
 * Time Between Dates — calendar span + Working Time / Custom Time exclusions.
 * Reuses Day Counter UTC date-only ranges. Seconds/minutes/hours = days×86400/1440/24.
 * Reverse To < From is rejected (not auto-swapped).
 */

export type {
  DayOfWeek,
  DayCounterUnit,
} from '../day-counter/types';

export {
  ALL_DAYS,
  DEFAULT_WORKING_DAYS,
  MAX_EXCLUSIONS,
  localTodayIso,
} from '../day-counter/types';

import type { DayCounterResult, DayOfWeek } from '../day-counter/types';
import {
  DEFAULT_WORKING_DAYS,
  localTodayIso,
} from '../day-counter/types';

export type TimeBetweenUnit =
  | 'seconds'
  | 'minutes'
  | 'hours'
  | 'days'
  | 'weeks'
  | 'months'
  | 'years';

export type WorkingTimeUnit = 'days' | 'weeks';

export const UNIT_OPTIONS: readonly {
  value: TimeBetweenUnit;
  label: string;
}[] = [
  { value: 'seconds', label: 'Seconds' },
  { value: 'minutes', label: 'Minutes' },
  { value: 'hours', label: 'Hours' },
  { value: 'days', label: 'Days' },
  { value: 'weeks', label: 'Weeks' },
  { value: 'months', label: 'Months' },
  { value: 'years', label: 'Years' },
];

export const WORKING_UNIT_OPTIONS: readonly {
  value: WorkingTimeUnit;
  label: string;
}[] = [
  { value: 'days', label: 'Days' },
  { value: 'weeks', label: 'Weeks' },
];

export const MODEL_NOTE =
  'Calendar days use date-only UTC ranges: exclusive = [From, To), inclusive = [From, To]. Hours/minutes/seconds = totalDays×24 / ×1,440 / ×86,400 (calendar-day semantics, not DST-aware elapsed ms). Years/months use exact-age calendar borrow. Working Time follows selected weekdays; Custom Time excludes extra calendar dates from the working tally.';

export const DISCLAIMER =
  'Educational date-span helper only—not payroll, SLA, or legal dating advice. Enter holidays yourself; no regional holiday dataset is applied automatically.';

export interface TimeBetweenDatesInput {
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  unit: TimeBetweenUnit;
  workingUnit: WorkingTimeUnit;
  workingDays: DayOfWeek[];
  excludeWeekends: boolean;
  excludeHolidays: boolean;
  holidays: string[];
  customExcludedDates: string[];
  workingOpen: boolean;
  customOpen: boolean;
  detailsOpen: boolean;
}

export type TimeBetweenDatesFieldErrors = {
  fromDate?: string;
  toDate?: string;
  holidays?: string;
  customExcludedDates?: string;
  form?: string;
};

export interface TimeBetweenDatesResult extends DayCounterResult {
  weekdayCalendarDays: number;
  weekendCalendarDays: number;
  businessDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  workingResultLabel: string;
  timeBetweenUnit: TimeBetweenUnit;
}

export function createEmptyInput(
  today = localTodayIso()
): TimeBetweenDatesInput {
  return {
    fromDate: today,
    toDate: today,
    includeEndDate: false,
    unit: 'days',
    workingUnit: 'days',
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

export function createBlankInput(): TimeBetweenDatesInput {
  return {
    fromDate: '',
    toDate: '',
    includeEndDate: false,
    unit: 'days',
    workingUnit: 'days',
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
