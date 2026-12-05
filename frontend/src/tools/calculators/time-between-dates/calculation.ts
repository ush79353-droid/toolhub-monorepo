/**
 * Time Between Dates engine — Day Counter math + H/M/S calendar conversions.
 */

import {
  compareCalendarDates,
  formatLongDate,
  getDateRange,
  getDayCounterResult,
  getDaysBetween,
  getExclusiveDays,
  getInclusiveDays,
  isValidCalendarDate,
  isValidDate,
  isWeekend,
  isWorkingDay,
  normalizeDate,
  parseDateOnly,
} from '../day-counter/calculation';
import type { DayCounterUnit, DayOfWeek } from '../day-counter/types';
import type {
  TimeBetweenDatesResult,
  TimeBetweenUnit,
  WorkingTimeUnit,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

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

export function calculateCalendarDays(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean
): number {
  return getDaysBetween(fromIso, toIso, includeEndDate);
}

export function calculateTotalDays(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean
): number {
  return calculateCalendarDays(fromIso, toIso, includeEndDate);
}

export function calculateSecondsBetweenDates(totalDays: number): number {
  return totalDays * 86_400;
}

export function calculateMinutesBetweenDates(totalDays: number): number {
  return totalDays * 1_440;
}

export function calculateHoursBetweenDates(totalDays: number): number {
  return totalDays * 24;
}

export function calculateWeeksBetweenDates(totalDays: number): {
  weeks: number;
  remainingDays: number;
} {
  return {
    weeks: Math.floor(totalDays / 7),
    remainingDays: totalDays % 7,
  };
}

export function calculateMonthsBetweenDates(
  fromIso: string,
  toIso: string
): { years: number; months: number; days: number; totalMonths: number } {
  const base = getDayCounterResult(
    fromIso,
    toIso,
    false,
    'months',
    [],
    false,
    false,
    [],
    []
  );
  return {
    years: base.calendarYears,
    months: base.calendarMonths,
    days: base.calendarDaysRemainder,
    totalMonths: base.totalMonths,
  };
}

export function calculateYearsBetweenDates(
  fromIso: string,
  toIso: string
): number {
  return calculateMonthsBetweenDates(fromIso, toIso).years;
}

export function calculateWorkingDays(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean,
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean,
  excludeHolidays: boolean,
  holidays: readonly string[],
  customExcludedDates: readonly string[]
): number {
  return getDayCounterResult(
    fromIso,
    toIso,
    includeEndDate,
    'days',
    workingDays,
    excludeWeekends,
    excludeHolidays,
    holidays,
    customExcludedDates
  ).workingDaysCount;
}

export function calculateDateDifference(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean
): {
  totalDays: number;
  exclusiveDays: number;
  inclusiveDays: number;
  totalWeeks: number;
  remainingDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
} {
  const exclusiveDays = getExclusiveDays(fromIso, toIso);
  const inclusiveDays = exclusiveDays + 1;
  const totalDays = includeEndDate ? inclusiveDays : exclusiveDays;
  const { weeks, remainingDays } = calculateWeeksBetweenDates(totalDays);
  return {
    totalDays,
    exclusiveDays,
    inclusiveDays,
    totalWeeks: weeks,
    remainingDays,
    totalHours: calculateHoursBetweenDates(totalDays),
    totalMinutes: calculateMinutesBetweenDates(totalDays),
    totalSeconds: calculateSecondsBetweenDates(totalDays),
  };
}

function toDayCounterUnit(unit: TimeBetweenUnit): DayCounterUnit {
  if (unit === 'weeks' || unit === 'months' || unit === 'years') return unit;
  return 'days';
}

function formatUnitLabel(
  unit: TimeBetweenUnit,
  value: number,
  remainingDays: number
): string {
  if (unit === 'weeks') {
    const rem =
      remainingDays > 0
        ? ` (+${remainingDays} day${remainingDays === 1 ? '' : 's'})`
        : '';
    return `${value.toLocaleString('en-US')} week${value === 1 ? '' : 's'}${rem}`;
  }
  const noun =
    unit === 'seconds'
      ? 'second'
      : unit === 'minutes'
        ? 'minute'
        : unit === 'hours'
          ? 'hour'
          : unit === 'days'
            ? 'day'
            : unit === 'months'
              ? 'month'
              : 'year';
  return `${value.toLocaleString('en-US')} ${noun}${value === 1 ? '' : 's'}`;
}

function workingLabel(
  workingDaysCount: number,
  workingUnit: WorkingTimeUnit
): string {
  if (workingUnit === 'weeks') {
    const w = Math.floor(workingDaysCount / 7);
    const rem = workingDaysCount % 7;
    const remPart =
      rem > 0 ? ` (+${rem} day${rem === 1 ? '' : 's'})` : '';
    return `${w.toLocaleString('en-US')} week${w === 1 ? '' : 's'}${remPart}`;
  }
  return `${workingDaysCount.toLocaleString('en-US')} working day${workingDaysCount === 1 ? '' : 's'}`;
}

export function calculateTimeBetweenDates(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean,
  unit: TimeBetweenUnit,
  workingUnit: WorkingTimeUnit,
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean,
  excludeHolidays: boolean,
  holidays: readonly string[],
  customExcludedDates: readonly string[]
): TimeBetweenDatesResult {
  if (compareCalendarDates(toIso, fromIso) < 0) {
    throw new Error('The end date must be on or after the start date.');
  }

  const base = getDayCounterResult(
    fromIso,
    toIso,
    includeEndDate,
    toDayCounterUnit(unit),
    workingDays,
    excludeWeekends,
    excludeHolidays,
    holidays,
    customExcludedDates
  );

  const dates = getDateRange(fromIso, toIso, includeEndDate);
  let weekendCalendarDays = 0;
  for (const d of dates) {
    if (isWeekend(d)) weekendCalendarDays += 1;
  }
  const weekdayCalendarDays = dates.length - weekendCalendarDays;

  const totalHours = calculateHoursBetweenDates(base.totalDays);
  const totalMinutes = calculateMinutesBetweenDates(base.totalDays);
  const totalSeconds = calculateSecondsBetweenDates(base.totalDays);

  let resultValue = base.resultValue;
  if (unit === 'hours') resultValue = totalHours;
  else if (unit === 'minutes') resultValue = totalMinutes;
  else if (unit === 'seconds') resultValue = totalSeconds;
  else if (unit === 'days') resultValue = base.totalDays;

  const resultLabel = formatUnitLabel(
    unit,
    resultValue,
    unit === 'weeks' ? base.remainingDays : 0
  );

  return {
    ...base,
    weekdayCalendarDays,
    weekendCalendarDays,
    businessDays: base.workingDaysCount,
    totalHours,
    totalMinutes,
    totalSeconds,
    workingResultLabel: workingLabel(base.workingDaysCount, workingUnit),
    timeBetweenUnit: unit,
    resultValue,
    resultUnit: toDayCounterUnit(unit),
    resultLabel,
    primaryLabel: resultLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatDateDifference(
  result: TimeBetweenDatesResult
): string {
  return result.primaryLabel;
}

export function getDateDifferenceSummary(
  result: TimeBetweenDatesResult,
  pageUrl: string
): string {
  return [
    'Time Between Dates Calculator — Omega Calculators',
    '',
    `From: ${result.fromDateLabel}`,
    `To: ${result.toDateLabel}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Time between: ${result.primaryLabel}`,
    `Working time: ${result.workingResultLabel}`,
    '',
    `Total calendar days: ${result.totalDays.toLocaleString('en-US')}`,
    `Hours (days×24): ${result.totalHours.toLocaleString('en-US')}`,
    `Minutes (days×1,440): ${result.totalMinutes.toLocaleString('en-US')}`,
    `Seconds (days×86,400): ${result.totalSeconds.toLocaleString('en-US')}`,
    `Weekdays: ${result.weekdayCalendarDays.toLocaleString('en-US')}`,
    `Weekend days: ${result.weekendCalendarDays.toLocaleString('en-US')}`,
    `Business/working days: ${result.businessDays.toLocaleString('en-US')}`,
    `Calendar duration: ${result.calendarYears}y ${result.calendarMonths}m ${result.calendarDaysRemainder}d`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

export function formatResultSummary(
  result: TimeBetweenDatesResult,
  pageUrl: string
): string {
  return getDateDifferenceSummary(result, pageUrl);
}

export function validateDateRange(
  fromIso: string,
  toIso: string
): { ok: true } | { ok: false; message: string } {
  if (!isValidDate(fromIso) || !isValidDate(toIso)) {
    return { ok: false, message: 'Please enter valid calendar dates.' };
  }
  if (compareCalendarDates(toIso, fromIso) < 0) {
    return {
      ok: false,
      message: 'The end date must be on or after the start date.',
    };
  }
  return { ok: true };
}
