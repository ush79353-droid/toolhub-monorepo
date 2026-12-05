/**
 * Number of Days engine — wraps Day Counter calendar/business math.
 * Exclusive days = To − From (UTC date index). Inclusive = exclusive + 1.
 */

import {
  getDateRange,
  getDayCounterResult,
  getDaysBetween,
  getExclusiveDays,
  getInclusiveDays,
  isValidCalendarDate,
  isWeekend,
  isWorkingDay,
  normalizeDate,
  formatLongDate,
  compareCalendarDates,
  isValidDate,
  parseDateOnly,
} from '../day-counter/calculation';
import type {
  DayCounterUnit,
  DayOfWeek,
} from '../day-counter/types';
import { DISCLAIMER, MODEL_NOTE, type NumberOfDaysResult } from './types';

export {
  getExclusiveDays,
  getInclusiveDays,
  getDaysBetween,
  isValidCalendarDate,
  isWorkingDay,
  isWeekend,
  normalizeDate,
  formatLongDate,
  compareCalendarDates,
  isValidDate,
  parseDateOnly,
  getDateRange,
};

export function calculateNumberOfDays(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean,
  unit: DayCounterUnit,
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean,
  excludeHolidays: boolean,
  holidays: readonly string[],
  customExcludedDates: readonly string[]
): NumberOfDaysResult {
  const base = getDayCounterResult(
    fromIso,
    toIso,
    includeEndDate,
    unit,
    workingDays,
    excludeWeekends,
    excludeHolidays,
    holidays,
    customExcludedDates
  );

  const earlier =
    compareCalendarDates(fromIso, toIso) <= 0 ? fromIso : toIso;
  const later =
    compareCalendarDates(fromIso, toIso) <= 0 ? toIso : fromIso;
  const dates = getDateRange(earlier, later, includeEndDate);

  let weekendCalendarDays = 0;
  for (const d of dates) {
    if (isWeekend(d)) weekendCalendarDays += 1;
  }
  const weekdayCalendarDays = dates.length - weekendCalendarDays;

  return {
    ...base,
    weekdayCalendarDays,
    weekendCalendarDays,
    businessDays: base.workingDaysCount,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: NumberOfDaysResult,
  pageUrl: string
): string {
  return [
    'Number of Days Calculator — Omega Calculators',
    '',
    `From: ${result.fromDateLabel}`,
    `To: ${result.toDateLabel}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Time between unit: ${result.resultUnit}`,
    '',
    `Result: ${result.resultLabel}`,
    `Total calendar days: ${result.totalDays.toLocaleString('en-US')}`,
    `Weekdays (Mon–Fri): ${result.weekdayCalendarDays.toLocaleString('en-US')}`,
    `Weekend days (Sat–Sun): ${result.weekendCalendarDays.toLocaleString('en-US')}`,
    `Business days: ${result.businessDays.toLocaleString('en-US')}`,
    `Holiday exclusions: ${result.holidayDays}`,
    `Custom exclusions: ${result.customExcludedDays}`,
    `Completed weeks: ${result.completedWeeks} (+${result.remainingDays}d)`,
    `Calendar duration: ${result.calendarYears}y ${result.calendarMonths}m ${result.calendarDaysRemainder}d`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
