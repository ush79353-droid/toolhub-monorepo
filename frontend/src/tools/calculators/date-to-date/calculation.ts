import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalHours,
  calculateTotalMinutes,
  calculateTotalWeeks,
  compareCalendarDates,
  formatLongDate,
  getDaysInMonth,
  getWeekdayOfBirth,
  isLeapYear,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type { DateToDateResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  parseDateOnly,
  isLeapYear,
  formatLongDate,
  compareCalendarDates,
  getDaysInMonth,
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

export function getDayOfWeek(iso: string): string {
  return getWeekdayOfBirth(iso);
}

export function getMonthName(iso: string): string {
  const p = parseDateOnly(iso);
  if (!p) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(p.year, p.month - 1, 1)));
}

/** Feb 29 dates in [earlier, later) or [earlier, later] when includeEnd. */
export function countLeapDays(
  startIso: string,
  endIso: string,
  includeEndDate: boolean
): number {
  const earlier =
    compareCalendarDates(startIso, endIso) <= 0 ? startIso : endIso;
  const later =
    compareCalendarDates(startIso, endIso) <= 0 ? endIso : startIso;
  const a = parseDateOnly(earlier)!;
  const b = parseDateOnly(later)!;
  let count = 0;
  for (let y = a.year; y <= b.year; y++) {
    if (!isLeapYear(y)) continue;
    const feb29 = `${String(y).padStart(4, '0')}-02-29`;
    if (compareCalendarDates(feb29, earlier) < 0) continue;
    if (includeEndDate) {
      if (compareCalendarDates(feb29, later) > 0) continue;
    } else if (compareCalendarDates(feb29, later) >= 0) {
      continue;
    }
    count += 1;
  }
  return count;
}

export function calculateCalendarDuration(
  startIso: string,
  endIso: string
): { years: number; months: number; days: number } {
  const earlier =
    compareCalendarDates(startIso, endIso) <= 0 ? startIso : endIso;
  const later =
    compareCalendarDates(startIso, endIso) <= 0 ? endIso : startIso;
  return calculateExactAge(earlier, later);
}

export function getDateDifference(
  startIso: string,
  endIso: string
): { years: number; months: number; days: number } {
  return calculateCalendarDuration(startIso, endIso);
}

export function calculateExclusiveDays(startIso: string, endIso: string): number {
  const earlier =
    compareCalendarDates(startIso, endIso) <= 0 ? startIso : endIso;
  const later =
    compareCalendarDates(startIso, endIso) <= 0 ? endIso : startIso;
  return calculateTotalDays(earlier, later, false);
}

export function calculateInclusiveDays(startIso: string, endIso: string): number {
  return calculateExclusiveDays(startIso, endIso) + 1;
}

export function calculateTotalDaysForInterval(
  startIso: string,
  endIso: string,
  includeEndDate: boolean
): number {
  return includeEndDate
    ? calculateInclusiveDays(startIso, endIso)
    : calculateExclusiveDays(startIso, endIso);
}

export function calculateTotalWeeksForDays(totalDays: number): {
  weeks: number;
  remainingDays: number;
} {
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  return { weeks, remainingDays: remainderDays };
}

export function calculateTotalMonthsFromDuration(
  years: number,
  months: number
): number {
  return years * 12 + months;
}

export function calculateTotalYearsFromDuration(years: number): number {
  return years;
}

export function calculateTotalHoursFromDays(totalDays: number): number {
  return calculateTotalHours(totalDays);
}

export function calculateTotalMinutesFromDays(totalDays: number): number {
  return calculateTotalMinutes(totalDays);
}

export function getDateToDateResult(
  startIso: string,
  endIso: string,
  includeEndDate: boolean
): DateToDateResult {
  if (!isValidDate(startIso) || !isValidDate(endIso)) {
    throw new Error('Invalid date');
  }

  const datesReversed = compareCalendarDates(endIso, startIso) < 0;
  const age = calculateCalendarDuration(startIso, endIso);
  const exclusiveDays = calculateExclusiveDays(startIso, endIso);
  const inclusiveDays = exclusiveDays + 1;
  const totalDays = includeEndDate ? inclusiveDays : exclusiveDays;
  const { weeks, remainingDays } = calculateTotalWeeksForDays(totalDays);
  const leapDays = countLeapDays(startIso, endIso, includeEndDate);

  const primaryParts: string[] = [];
  if (age.years > 0) {
    primaryParts.push(`${age.years} year${age.years === 1 ? '' : 's'}`);
  }
  if (age.months > 0) {
    primaryParts.push(`${age.months} month${age.months === 1 ? '' : 's'}`);
  }
  if (age.days > 0 || primaryParts.length === 0) {
    primaryParts.push(`${age.days} day${age.days === 1 ? '' : 's'}`);
  }

  return {
    startDateIso: startIso,
    endDateIso: endIso,
    startDateLabel: formatLongDate(startIso),
    endDateLabel: formatLongDate(endIso),
    years: age.years,
    months: age.months,
    days: age.days,
    totalDays,
    inclusiveDays,
    exclusiveDays,
    totalWeeks: weeks,
    remainingDays,
    totalMonths: calculateTotalMonthsFromDuration(age.years, age.months),
    totalYears: calculateTotalYearsFromDuration(age.years),
    totalHours: calculateTotalHoursFromDays(totalDays),
    totalMinutes: calculateTotalMinutesFromDays(totalDays),
    startWeekday: getDayOfWeek(startIso),
    endWeekday: getDayOfWeek(endIso),
    startMonth: getMonthName(startIso),
    endMonth: getMonthName(endIso),
    leapDays,
    crossesLeapYear: leapDays > 0,
    datesReversed,
    includeEndDate,
    primaryLabel: primaryParts.join(', '),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DateToDateResult,
  pageUrl: string
): string {
  return [
    'Date To Date Calculator — Omega Calculators',
    '',
    `Start date: ${result.startDateLabel} (${result.startWeekday})`,
    `End date: ${result.endDateLabel} (${result.endWeekday})`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    '',
    `Time between dates: ${result.primaryLabel}`,
    `Years: ${result.years}`,
    `Months: ${result.months}`,
    `Days: ${result.days}`,
    `Total days: ${result.totalDays.toLocaleString('en-US')}`,
    `Total weeks: ${result.totalWeeks} (+${result.remainingDays}d)`,
    `Leap days in interval: ${result.leapDays}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
