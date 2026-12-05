import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalWeeks,
  compareCalendarDates,
  formatLongDate,
  isLeapYear,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import {
  addDaysIso,
  getDateRange,
  getWeekday,
} from '../business-days/calculation';
import type {
  DayCounterResult,
  DayCounterUnit,
  DayOfWeek,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  parseDateOnly,
  isLeapYear,
  formatLongDate,
  compareCalendarDates,
  getWeekday,
  getDateRange,
  addDaysIso,
};

const UTC_DAY: Record<DayOfWeek, number> = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

export function validateDate(raw: string): boolean {
  return isValidDate(raw.trim());
}

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function isValidCalendarDate(iso: string): boolean {
  return isValidDate(iso);
}

export function getDayOfWeekName(iso: string): DayOfWeek {
  const map: DayOfWeek[] = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];
  return map[getWeekday(iso)]!;
}

export function isWeekend(iso: string): boolean {
  const d = getWeekday(iso);
  return d === 0 || d === 6;
}

/** Effective working weekdays after Exclude weekends. */
export function effectiveWorkingDays(
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean
): Set<number> {
  const set = new Set<number>();
  for (const day of workingDays) {
    const n = UTC_DAY[day];
    if (excludeWeekends && (n === 0 || n === 6)) continue;
    set.add(n);
  }
  return set;
}

export function isWorkingDay(
  iso: string,
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean
): boolean {
  return effectiveWorkingDays(workingDays, excludeWeekends).has(
    getWeekday(iso)
  );
}

export function getExclusiveDays(fromIso: string, toIso: string): number {
  const earlier =
    compareCalendarDates(fromIso, toIso) <= 0 ? fromIso : toIso;
  const later =
    compareCalendarDates(fromIso, toIso) <= 0 ? toIso : fromIso;
  return calculateTotalDays(earlier, later, false);
}

export function getInclusiveDays(fromIso: string, toIso: string): number {
  return getExclusiveDays(fromIso, toIso) + 1;
}

export function getDaysBetween(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean
): number {
  return includeEndDate
    ? getInclusiveDays(fromIso, toIso)
    : getExclusiveDays(fromIso, toIso);
}

export function getCompletedWeeks(totalDays: number): number {
  return calculateTotalWeeks(totalDays).weeks;
}

export function getRemainingDays(totalDays: number): number {
  return calculateTotalWeeks(totalDays).remainderDays;
}

export function getCalendarMonths(
  fromIso: string,
  toIso: string
): { years: number; months: number; days: number } {
  const earlier =
    compareCalendarDates(fromIso, toIso) <= 0 ? fromIso : toIso;
  const later =
    compareCalendarDates(fromIso, toIso) <= 0 ? toIso : fromIso;
  return calculateExactAge(earlier, later);
}

export function getCalendarYears(fromIso: string, toIso: string): number {
  return getCalendarMonths(fromIso, toIso).years;
}

function uniqueNormalized(rawList: readonly string[]): Set<string> {
  const set = new Set<string>();
  for (const raw of rawList) {
    const iso = normalizeDate(raw);
    if (iso) set.add(iso);
  }
  return set;
}

export function getWeekendDays(
  dates: readonly string[],
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean
): number {
  let n = 0;
  for (const d of dates) {
    if (!isWorkingDay(d, workingDays, excludeWeekends)) n += 1;
  }
  return n;
}

export function getHolidayDays(
  dates: readonly string[],
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean,
  holidays: readonly string[],
  excludeHolidays: boolean
): number {
  if (!excludeHolidays) return 0;
  const inRange = new Set(dates);
  const holidaySet = uniqueNormalized(holidays);
  let n = 0;
  for (const iso of holidaySet) {
    if (!inRange.has(iso)) continue;
    if (!isWorkingDay(iso, workingDays, excludeWeekends)) continue;
    n += 1;
  }
  return n;
}

export function getCustomExcludedDays(
  dates: readonly string[],
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean,
  holidays: readonly string[],
  excludeHolidays: boolean,
  customExcluded: readonly string[]
): number {
  const inRange = new Set(dates);
  const holidaySet =
    excludeHolidays ? uniqueNormalized(holidays) : new Set<string>();
  const customSet = uniqueNormalized(customExcluded);
  let n = 0;
  for (const iso of customSet) {
    if (!inRange.has(iso)) continue;
    if (!isWorkingDay(iso, workingDays, excludeWeekends)) continue;
    if (holidaySet.has(iso)) continue; // already counted as holiday
    n += 1;
  }
  return n;
}

export function getWorkingDays(
  dates: readonly string[],
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean,
  holidays: readonly string[],
  excludeHolidays: boolean,
  customExcluded: readonly string[]
): number {
  const holidaySet =
    excludeHolidays ? uniqueNormalized(holidays) : new Set<string>();
  const customSet = uniqueNormalized(customExcluded);
  let n = 0;
  for (const d of dates) {
    if (!isWorkingDay(d, workingDays, excludeWeekends)) continue;
    if (holidaySet.has(d) || customSet.has(d)) continue;
    n += 1;
  }
  return n;
}

function unitResultLabel(
  unit: DayCounterUnit,
  value: number,
  remainingDays: number
): string {
  if (unit === 'days') {
    return `${value.toLocaleString('en-US')} day${value === 1 ? '' : 's'}`;
  }
  if (unit === 'weeks') {
    const weeksPart = `${value} week${value === 1 ? '' : 's'}`;
    if (remainingDays === 0) return weeksPart;
    return `${weeksPart} + ${remainingDays} day${remainingDays === 1 ? '' : 's'}`;
  }
  if (unit === 'months') {
    return `${value.toLocaleString('en-US')} month${value === 1 ? '' : 's'}`;
  }
  return `${value.toLocaleString('en-US')} year${value === 1 ? '' : 's'}`;
}

export function getDayCounterResult(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean,
  unit: DayCounterUnit,
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean,
  excludeHolidays: boolean,
  holidays: readonly string[],
  customExcludedDates: readonly string[]
): DayCounterResult {
  if (!isValidDate(fromIso) || !isValidDate(toIso)) {
    throw new Error('Invalid date');
  }

  const datesReversed = compareCalendarDates(toIso, fromIso) < 0;
  const earlier = datesReversed ? toIso : fromIso;
  const later = datesReversed ? fromIso : toIso;

  const exclusiveDays = getExclusiveDays(fromIso, toIso);
  const inclusiveDays = exclusiveDays + 1;
  const totalDays = includeEndDate ? inclusiveDays : exclusiveDays;
  const completedWeeks = getCompletedWeeks(totalDays);
  const remainingDays = getRemainingDays(totalDays);
  const age = getCalendarMonths(fromIso, toIso);
  const totalMonths = age.years * 12 + age.months;

  const dates = getDateRange(earlier, later, includeEndDate);
  const workingDaysCount = getWorkingDays(
    dates,
    workingDays,
    excludeWeekends,
    holidays,
    excludeHolidays,
    customExcludedDates
  );
  const weekendDays = getWeekendDays(dates, workingDays, excludeWeekends);
  const holidayDays = getHolidayDays(
    dates,
    workingDays,
    excludeWeekends,
    holidays,
    excludeHolidays
  );
  const customExcludedDays = getCustomExcludedDays(
    dates,
    workingDays,
    excludeWeekends,
    holidays,
    excludeHolidays,
    customExcludedDates
  );
  const workingWeeks = Math.floor(workingDaysCount / 7);
  const workingRemainderDays = workingDaysCount % 7;

  let resultValue = totalDays;
  if (unit === 'weeks') resultValue = completedWeeks;
  else if (unit === 'months') resultValue = totalMonths;
  else if (unit === 'years') resultValue = age.years;

  const resultLabel = unitResultLabel(
    unit,
    resultValue,
    unit === 'weeks' ? remainingDays : 0
  );

  return {
    fromDateIso: fromIso,
    toDateIso: toIso,
    fromDateLabel: formatLongDate(fromIso),
    toDateLabel: formatLongDate(toIso),
    includeEndDate,
    datesReversed,
    totalDays,
    exclusiveDays,
    inclusiveDays,
    completedWeeks,
    remainingDays,
    calendarYears: age.years,
    calendarMonths: age.months,
    calendarDaysRemainder: age.days,
    totalMonths,
    totalYears: age.years,
    workingDaysCount,
    weekendDays,
    holidayDays,
    customExcludedDays,
    workingWeeks,
    workingRemainderDays,
    resultValue,
    resultUnit: unit,
    resultLabel,
    primaryLabel: resultLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DayCounterResult,
  pageUrl: string
): string {
  return [
    'Day Counter — Omega Calculators',
    '',
    `From: ${result.fromDateLabel}`,
    `To: ${result.toDateLabel}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Time between unit: ${result.resultUnit}`,
    '',
    `Result: ${result.resultLabel}`,
    `Total calendar days: ${result.totalDays.toLocaleString('en-US')}`,
    `Completed weeks: ${result.completedWeeks} (+${result.remainingDays}d)`,
    `Calendar duration: ${result.calendarYears}y ${result.calendarMonths}m ${result.calendarDaysRemainder}d`,
    `Working days: ${result.workingDaysCount.toLocaleString('en-US')}`,
    `Weekend/non-working days: ${result.weekendDays}`,
    `Holiday exclusions: ${result.holidayDays}`,
    `Custom exclusions: ${result.customExcludedDays}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
