import {
  calculateTotalDays,
  calculateTotalWeeks,
  compareCalendarDates,
  formatLongDate,
  getWeekdayOfBirth,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import { addCalendarMonthsClamped } from '../baby-age/calculation';
import { addDaysIso } from '../business-days/calculation';
import type {
  CalendarCalculatorResult,
  CalendarOperation,
} from './types';
import { DISCLAIMER, MAX_ISO_YEAR, MIN_ISO_YEAR, MODEL_NOTE } from './types';

export {
  isValidDate,
  parseDateOnly,
  formatLongDate,
  compareCalendarDates,
} from '../age/calculation';

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function addYears(iso: string, years: number): string {
  return addCalendarMonthsClamped(iso, years * 12);
}

export function subtractYears(iso: string, years: number): string {
  return addYears(iso, -years);
}

export function addMonths(iso: string, months: number): string {
  return addCalendarMonthsClamped(iso, months);
}

export function subtractMonths(iso: string, months: number): string {
  return addMonths(iso, -months);
}

export function addWeeks(iso: string, weeks: number): string {
  return addDaysIso(iso, weeks * 7);
}

export function subtractWeeks(iso: string, weeks: number): string {
  return addWeeks(iso, -weeks);
}

export function addDays(iso: string, days: number): string {
  return addDaysIso(iso, days);
}

export function subtractDays(iso: string, days: number): string {
  return addDays(iso, -days);
}

export function getDayOfWeek(iso: string): string {
  return getWeekdayOfBirth(iso);
}

export function formatCalendarDate(iso: string): string {
  return `${getDayOfWeek(iso)}, ${formatLongDate(iso)}`;
}

export function formatISODate(iso: string): string {
  return iso;
}

/**
 * Order: years → months → weeks → days (signed by operation).
 */
export function calculateCalendarDate(
  startIso: string,
  operation: CalendarOperation,
  years: number,
  months: number,
  weeks: number,
  days: number
): string {
  const sign = operation === 'add' ? 1 : -1;
  let cur = startIso;
  cur = addYears(cur, sign * years);
  cur = addMonths(cur, sign * months);
  cur = addWeeks(cur, sign * weeks);
  cur = addDays(cur, sign * days);
  assertSupportedYear(cur);
  return cur;
}

function assertSupportedYear(iso: string): void {
  const p = parseDateOnly(iso);
  if (!p || p.year < MIN_ISO_YEAR || p.year > MAX_ISO_YEAR) {
    throw new Error('Date out of range');
  }
}

export function calculateTotalDaysDifference(
  startIso: string,
  endIso: string
): number {
  const cmp = compareCalendarDates(endIso, startIso);
  if (cmp >= 0) return calculateTotalDays(startIso, endIso, false);
  return -calculateTotalDays(endIso, startIso, false);
}

export function calculateCalendar(
  startIso: string,
  operation: CalendarOperation,
  years: number,
  months: number,
  weeks: number,
  days: number
): CalendarCalculatorResult {
  const endIso = calculateCalendarDate(
    startIso,
    operation,
    years,
    months,
    weeks,
    days
  );
  const totalDays = calculateTotalDaysDifference(startIso, endIso);
  const absDays = Math.abs(totalDays);
  const { weeks: totalWeeks, remainderDays } = calculateTotalWeeks(absDays);

  return {
    startDateIso: startIso,
    endDateIso: endIso,
    startDateLabel: formatLongDate(startIso),
    endDateLabel: formatLongDate(endIso),
    operation,
    years,
    months,
    weeks,
    days,
    totalDays,
    totalWeeks,
    weekRemainderDays: remainderDays,
    dayOfWeek: getDayOfWeek(endIso),
    formattedDate: formatCalendarDate(endIso),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatCalendarResult(result: CalendarCalculatorResult): string {
  return result.formattedDate;
}

export function formatResultSummary(
  result: CalendarCalculatorResult,
  pageUrl: string
): string {
  return [
    'Calendar Calculator — Omega Calculators',
    '',
    `Starting date: ${result.startDateLabel}`,
    `Operation: ${result.operation === 'add' ? 'Add' : 'Subtract'}`,
    `Years: ${result.years}`,
    `Months: ${result.months}`,
    `Weeks: ${result.weeks}`,
    `Days: ${result.days}`,
    '',
    `Calculated date: ${result.formattedDate}`,
    `ISO: ${result.endDateIso}`,
    `Day of week: ${result.dayOfWeek}`,
    `Signed day difference: ${result.totalDays.toLocaleString('en-US')}`,
    `Absolute weeks: ${result.totalWeeks} (+${result.weekRemainderDays}d)`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
