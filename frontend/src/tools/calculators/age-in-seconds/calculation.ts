import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalWeeks,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '@/tools/calculators/age/calculation';
import type { AgeInSecondsResult } from './types';
import {
  AVG_GREGORIAN_MONTH_SECONDS,
  AVG_GREGORIAN_YEAR_SECONDS,
  DISCLAIMER,
  MODEL_NOTE,
} from './types';

export {
  isValidDate,
  parseDateOnly,
  formatLongDate,
  compareCalendarDates,
  calculateExactAge,
  calculateTotalDays,
  calculateTotalWeeks,
  AVG_GREGORIAN_YEAR_SECONDS,
  AVG_GREGORIAN_MONTH_SECONDS,
};

export function getDaysBetweenDates(
  startDate: string,
  endDate: string
): number {
  return calculateTotalDays(startDate, endDate, false);
}

export function getElapsedSeconds(
  startDate: string,
  endDate: string
): number {
  return getDaysBetweenDates(startDate, endDate) * 86_400;
}

export function getElapsedMilliseconds(
  startDate: string,
  endDate: string
): number {
  return getElapsedSeconds(startDate, endDate) * 1000;
}

export function formatSeconds(totalSeconds: number): string {
  const n = totalSeconds.toLocaleString('en-US');
  return `${n} second${totalSeconds === 1 ? '' : 's'}`;
}

export function calculateAgeInSeconds(
  dateOfBirth: string,
  currentDate: string
): AgeInSecondsResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(currentDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(currentDate, dateOfBirth) < 0) {
    throw new Error('Current date before birth');
  }

  const totalDays = getDaysBetweenDates(dateOfBirth, currentDate);
  const totalSeconds = totalDays * 86_400;
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const exact = calculateExactAge(dateOfBirth, currentDate);

  return {
    totalDays,
    totalSeconds,
    totalMilliseconds: totalSeconds * 1000,
    totalMinutes: totalSeconds / 60,
    totalHours: totalSeconds / 3600,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    approxMonths: totalSeconds / AVG_GREGORIAN_MONTH_SECONDS,
    approxYears: totalSeconds / AVG_GREGORIAN_YEAR_SECONDS,
    completedYears: exact.years,
    remainingMonths: exact.months,
    remainingDays: exact.days,
    totalMonths: exact.years * 12 + exact.months,
    birthDateLabel: formatLongDate(dateOfBirth),
    currentDateLabel: formatLongDate(currentDate),
    exactAgeLabel: formatExactAge(exact),
    primaryLabel: formatSeconds(totalSeconds),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeInSecondsResult,
  pageUrl: string
): string {
  return [
    'Age in Seconds Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Current date: ${result.currentDateLabel}`,
    '',
    `Your age in seconds: ${result.primaryLabel}`,
    `Milliseconds: ${result.totalMilliseconds.toLocaleString('en-US')}`,
    `Minutes: ${result.totalMinutes.toLocaleString('en-US')}`,
    `Hours: ${result.totalHours.toLocaleString('en-US')}`,
    `Days: ${result.totalDays.toLocaleString('en-US')}`,
    `Weeks: ${result.totalWeeks} week${result.totalWeeks === 1 ? '' : 's'} + ${result.weekRemainderDays} day${result.weekRemainderDays === 1 ? '' : 's'}`,
    `Calendar age: ${result.exactAgeLabel}`,
    `Completed calendar months: ${result.totalMonths}`,
    `Approx. mean Gregorian years: ${result.approxYears.toFixed(4)}`,
    `Approx. mean Gregorian months: ${result.approxMonths.toFixed(2)}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
