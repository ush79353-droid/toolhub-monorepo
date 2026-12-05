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
import type { AgeInMonthsResult } from './types';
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

/** Completed calendar months (years×12 + months); never days÷30. */
export function getCompletedCalendarMonths(
  startDate: string,
  endDate: string
): number {
  const exact = calculateExactAge(startDate, endDate);
  return exact.years * 12 + exact.months;
}

export function formatAgeInMonths(totalMonths: number): string {
  const n = totalMonths.toLocaleString('en-US');
  return `${n} month${totalMonths === 1 ? '' : 's'}`;
}

export function calculateAgeInMonths(
  dateOfBirth: string,
  currentDate: string
): AgeInMonthsResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(currentDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(currentDate, dateOfBirth) < 0) {
    throw new Error('Current date before birth');
  }

  const exact = calculateExactAge(dateOfBirth, currentDate);
  const totalMonths = exact.years * 12 + exact.months;
  const totalDays = calculateTotalDays(dateOfBirth, currentDate, false);
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);

  return {
    totalMonths,
    completedYears: exact.years,
    remainingMonths: exact.months,
    remainingDays: exact.days,
    totalDays,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalHours: calculateTotalHours(totalDays),
    totalMinutes: calculateTotalMinutes(totalDays),
    totalSeconds: calculateTotalSeconds(totalDays),
    birthDateLabel: formatLongDate(dateOfBirth),
    currentDateLabel: formatLongDate(currentDate),
    exactAgeLabel: formatExactAge(exact),
    primaryLabel: formatAgeInMonths(totalMonths),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeInMonthsResult,
  pageUrl: string
): string {
  return [
    'Age in Months Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Current date: ${result.currentDateLabel}`,
    '',
    `Your age in months: ${result.primaryLabel}`,
    `Calendar age: ${result.exactAgeLabel}`,
    `Completed years: ${result.completedYears}`,
    `Remaining months: ${result.remainingMonths}`,
    `Remaining days: ${result.remainingDays}`,
    `Elapsed days: ${result.totalDays.toLocaleString('en-US')}`,
    `Weeks: ${result.totalWeeks} week${result.totalWeeks === 1 ? '' : 's'} + ${result.weekRemainderDays} day${result.weekRemainderDays === 1 ? '' : 's'}`,
    `Approx. hours (days×24): ${result.totalHours.toLocaleString('en-US')}`,
    `Approx. minutes (days×1,440): ${result.totalMinutes.toLocaleString('en-US')}`,
    `Approx. seconds (days×86,400): ${result.totalSeconds.toLocaleString('en-US')}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
