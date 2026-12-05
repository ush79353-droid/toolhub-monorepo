/**
 * Years-between engine — calendar days ÷ 365.25 + exact-age completed years.
 */

import {
  calculateExactAge,
  compareCalendarDates,
  formatLongDate,
  isLeapYear,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import {
  calculateCalendarDays,
  getDateRange,
} from '../business-days/calculation';
import type { YearsBetweenTwoDatesResult } from './types';
import {
  AVERAGE_GREGORIAN_YEAR_DAYS,
  DISCLAIMER,
  MODEL_NOTE,
} from './types';

export {
  isValidDate,
  formatLongDate,
  parseDateOnly,
  compareCalendarDates,
  isLeapYear,
  calculateCalendarDays,
  getDateRange,
};

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function calculateDecimalYears(totalDays: number): number {
  return totalDays / AVERAGE_GREGORIAN_YEAR_DAYS;
}

export function formatDecimalYears(n: number): string {
  const s = n.toFixed(4);
  return s.replace(/\.?0+$/, '') || '0';
}

export function calculateYearsBetweenTwoDates(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean
): YearsBetweenTwoDatesResult {
  if (compareCalendarDates(toIso, fromIso) < 0) {
    throw new Error('End before start');
  }

  const totalDays = calculateCalendarDays(fromIso, toIso, includeEndDate);
  const decimalYears = calculateDecimalYears(totalDays);
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingDaysAfterWeeks = totalDays % 7;
  const totalHours = totalDays * 24;

  // Exact-age on exclusive end: From → To. Inclusive: From → To+1 day via day count
  // for days; completed years still use calendar exact-age From → effective end.
  // For completed calendar years/months, measure From → To (exclusive of end as
  // birthday-style), then if includeEndDate and same calendar span needs +0 for years
  // when remaining days absorb — use exact age on effective exclusive end:
  // includeEndDate → age(From, To+1 day ISO).
  const ageToIso = includeEndDate
    ? (() => {
        const p = parseDateOnly(toIso)!;
        const utc = new Date(Date.UTC(p.year, p.month - 1, p.day + 1));
        return `${String(utc.getUTCFullYear()).padStart(4, '0')}-${String(utc.getUTCMonth() + 1).padStart(2, '0')}-${String(utc.getUTCDate()).padStart(2, '0')}`;
      })()
    : toIso;

  const age = calculateExactAge(fromIso, ageToIso);
  const completedYears = age.years;
  const completedMonths = age.years * 12 + age.months;
  const remainingDaysAfterAge = age.days;
  const totalMonthsApprox = completedMonths + remainingDaysAfterAge / 30.436875;

  const primaryLabel = `${formatDecimalYears(decimalYears)} yrs`;

  return {
    totalDays,
    decimalYears,
    completedYears,
    completedMonths,
    remainingDaysAfterAge,
    totalMonthsApprox,
    totalWeeks,
    remainingDaysAfterWeeks,
    totalHours,
    includeEndDate,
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
  result: YearsBetweenTwoDatesResult,
  pageUrl: string
): string {
  return [
    'Years Between Two Dates Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Years between (decimal): ${result.primaryLabel}`,
    `Total calendar days: ${result.totalDays}`,
    `Completed calendar years: ${result.completedYears}`,
    `Weeks: ${result.totalWeeks}`,
    `Hours: ${result.totalHours}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
