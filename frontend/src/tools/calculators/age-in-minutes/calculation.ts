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
import type { AgeInMinutesResult } from './types';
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

export function getMinutesBetweenDates(
  startDate: string,
  endDate: string
): number {
  return getDaysBetweenDates(startDate, endDate) * 1440;
}

export function getAgeInHours(totalMinutes: number): number {
  return totalMinutes / 60;
}

export function getAgeInSeconds(totalMinutes: number): number {
  return totalMinutes * 60;
}

export function formatAgeInMinutes(totalMinutes: number): string {
  const n = totalMinutes.toLocaleString('en-US');
  return `${n} minute${totalMinutes === 1 ? '' : 's'}`;
}

export function calculateAgeInMinutes(
  dateOfBirth: string,
  currentDate: string
): AgeInMinutesResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(currentDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(currentDate, dateOfBirth) < 0) {
    throw new Error('Current date before birth');
  }

  const totalDays = getDaysBetweenDates(dateOfBirth, currentDate);
  const totalMinutes = totalDays * 1440;
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const exact = calculateExactAge(dateOfBirth, currentDate);

  return {
    totalDays,
    totalMinutes,
    totalHours: getAgeInHours(totalMinutes),
    totalSeconds: getAgeInSeconds(totalMinutes),
    totalWeeks: weeks,
    remainingDays: remainderDays,
    years: exact.years,
    months: exact.months,
    days: exact.days,
    totalMonths: exact.years * 12 + exact.months,
    birthDateLabel: formatLongDate(dateOfBirth),
    currentDateLabel: formatLongDate(currentDate),
    exactAgeLabel: formatExactAge(exact),
    primaryLabel: formatAgeInMinutes(totalMinutes),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeInMinutesResult,
  pageUrl: string
): string {
  return [
    'Age in Minutes Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Current date: ${result.currentDateLabel}`,
    '',
    `Your age in minutes: ${result.primaryLabel}`,
    `Hours: ${result.totalHours.toLocaleString('en-US')}`,
    `Days: ${result.totalDays.toLocaleString('en-US')}`,
    `Weeks: ${result.totalWeeks} week${result.totalWeeks === 1 ? '' : 's'} + ${result.remainingDays} day${result.remainingDays === 1 ? '' : 's'}`,
    `Seconds: ${result.totalSeconds.toLocaleString('en-US')}`,
    `Calendar age: ${result.exactAgeLabel}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
