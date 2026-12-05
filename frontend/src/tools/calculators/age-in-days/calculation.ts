import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalHours,
  calculateTotalMinutes,
  calculateTotalSeconds,
  calculateTotalWeeks,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '@/tools/calculators/age/calculation';
import type { AgeInDaysResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  parseDateOnly,
  formatLongDate,
  compareCalendarDates,
  calculateExactAge,
  calculateTotalDays,
  calculateTotalWeeks,
};

export function getDaysBetweenDates(
  startDate: string,
  endDate: string
): number {
  return calculateTotalDays(startDate, endDate, false);
}

export function calculateCompletedWeeks(totalDays: number): {
  weeks: number;
  remainingDays: number;
} {
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  return { weeks, remainingDays: remainderDays };
}

export function formatAgeInDays(totalDays: number): string {
  const n = totalDays.toLocaleString('en-US');
  return `${n} day${totalDays === 1 ? '' : 's'}`;
}

export function calculateAgeInDays(
  dateOfBirth: string,
  asOfDate: string
): AgeInDaysResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(asOfDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(asOfDate, dateOfBirth) < 0) {
    throw new Error('As-of date before birth');
  }

  const totalDays = getDaysBetweenDates(dateOfBirth, asOfDate);
  const { weeks, remainingDays } = calculateCompletedWeeks(totalDays);
  const exact = calculateExactAge(dateOfBirth, asOfDate);
  const totalMonths = exact.years * 12 + exact.months;

  return {
    totalDays,
    totalWeeks: weeks,
    remainingDays,
    years: exact.years,
    months: exact.months,
    days: exact.days,
    totalMonths,
    totalHours: calculateTotalHours(totalDays),
    totalMinutes: calculateTotalMinutes(totalDays),
    totalSeconds: calculateTotalSeconds(totalDays),
    birthDateLabel: formatLongDate(dateOfBirth),
    asOfDateLabel: formatLongDate(asOfDate),
    exactAgeLabel: formatExactAge(exact),
    primaryLabel: formatAgeInDays(totalDays),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeInDaysResult,
  pageUrl: string
): string {
  return [
    'Age in Days Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `As of: ${result.asOfDateLabel}`,
    '',
    `Your age in days: ${result.primaryLabel}`,
    `Weeks: ${result.totalWeeks} week${result.totalWeeks === 1 ? '' : 's'} + ${result.remainingDays} day${result.remainingDays === 1 ? '' : 's'}`,
    `Calendar age: ${result.exactAgeLabel}`,
    `Completed months: ${result.totalMonths}`,
    `Hours (days×24): ${result.totalHours.toLocaleString('en-US')}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
