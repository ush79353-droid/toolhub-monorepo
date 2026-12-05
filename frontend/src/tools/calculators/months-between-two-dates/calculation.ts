/**
 * Months-between engine — exact-age whole months + fractional remainder.
 */

import {
  calculateExactAge,
  compareCalendarDates,
  formatLongDate,
  getDaysInMonth,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import {
  calculateCompleteMonths,
  getCalendarMonthDifference,
} from '../month/calculation';
import type { MonthsBetweenTwoDatesResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  formatLongDate,
  parseDateOnly,
  compareCalendarDates,
  getDaysInMonth,
  calculateCompleteMonths,
  getCalendarMonthDifference,
};

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

function toIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** Add whole calendar days using UTC date-only arithmetic. */
export function addCalendarDays(iso: string, days: number): string {
  const p = parseDateOnly(iso);
  if (!p) throw new Error('Invalid date');
  const utc = new Date(Date.UTC(p.year, p.month - 1, p.day + days));
  return toIso(
    utc.getUTCFullYear(),
    utc.getUTCMonth() + 1,
    utc.getUTCDate()
  );
}

function addMonthsIndex(
  year: number,
  month1to12: number,
  deltaMonths: number
): { year: number; month: number } {
  const idx = year * 12 + (month1to12 - 1) + deltaMonths;
  return { year: Math.floor(idx / 12), month: (idx % 12) + 1 };
}

/**
 * Days in the month that begins after `completeMonths` from `fromIso`
 * (anchor for the fractional remainder).
 */
export function referenceMonthDaysFor(
  fromIso: string,
  completeMonths: number
): number {
  const p = parseDateOnly(fromIso);
  if (!p) throw new Error('Invalid date');
  const dest = addMonthsIndex(p.year, p.month, completeMonths);
  return getDaysInMonth(dest.year, dest.month);
}

function trimNum(n: number, digits: number): string {
  const s = n.toFixed(digits);
  return s.replace(/\.?0+$/, '') || '0';
}

export function calculateMonthsBetweenTwoDates(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean
): MonthsBetweenTwoDatesResult {
  if (compareCalendarDates(toIso, fromIso) < 0) {
    throw new Error('End before start');
  }

  const effectiveToIso = includeEndDate
    ? addCalendarDays(toIso, 1)
    : toIso;

  // Inclusive same-day: From → From+1 day → exact-age 0m 1d.
  const age = calculateExactAge(fromIso, effectiveToIso);
  const completeMonths = age.years * 12 + age.months;
  const remainingDays = age.days;
  const referenceMonthDays = referenceMonthDaysFor(
    fromIso,
    completeMonths
  );
  const fractionalMonths =
    remainingDays === 0 ? 0 : remainingDays / referenceMonthDays;
  const totalMonths = completeMonths + fractionalMonths;

  const primaryLabel =
    remainingDays === 0
      ? `${completeMonths} month${completeMonths === 1 ? '' : 's'}`
      : `${trimNum(totalMonths, 6)} months (${completeMonths} complete + ${remainingDays}/${referenceMonthDays} day${remainingDays === 1 ? '' : 's'})`;

  return {
    totalMonths,
    completeMonths,
    remainingDays,
    referenceMonthDays,
    fractionalMonths,
    includeEndDate,
    effectiveToIso,
    fromDateIso: fromIso,
    toDateIso: toIso,
    fromLabel: formatLongDate(fromIso),
    toLabel: formatLongDate(toIso),
    primaryLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MonthsBetweenTwoDatesResult,
  pageUrl: string
): string {
  return [
    'Months Between Two Dates Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Months between: ${result.primaryLabel}`,
    `Total months: ${trimNum(result.totalMonths, 6)}`,
    `Complete months: ${result.completeMonths}`,
    `Remaining days: ${result.remainingDays} / ${result.referenceMonthDays}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
