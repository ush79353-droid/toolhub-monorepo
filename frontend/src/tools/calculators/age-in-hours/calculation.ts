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
import type { AgeInHoursResult } from './types';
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

export function getHoursBetweenDates(
  startDate: string,
  endDate: string
): number {
  return getDaysBetweenDates(startDate, endDate) * 24;
}

export function getAgeInMinutes(totalHours: number): number {
  return totalHours * 60;
}

export function getAgeInSeconds(totalHours: number): number {
  return totalHours * 3600;
}

export function formatAgeInHours(totalHours: number): string {
  const n = totalHours.toLocaleString('en-US');
  return `${n} hour${totalHours === 1 ? '' : 's'}`;
}

export function calculateAgeInHours(
  dateOfBirth: string,
  currentDate: string
): AgeInHoursResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(currentDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(currentDate, dateOfBirth) < 0) {
    throw new Error('Current date before birth');
  }

  const totalDays = getDaysBetweenDates(dateOfBirth, currentDate);
  const totalHours = totalDays * 24;
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const exact = calculateExactAge(dateOfBirth, currentDate);

  return {
    totalDays,
    totalHours,
    totalMinutes: getAgeInMinutes(totalHours),
    totalSeconds: getAgeInSeconds(totalHours),
    totalWeeks: weeks,
    remainingDays: remainderDays,
    years: exact.years,
    months: exact.months,
    days: exact.days,
    totalMonths: exact.years * 12 + exact.months,
    birthDateLabel: formatLongDate(dateOfBirth),
    currentDateLabel: formatLongDate(currentDate),
    exactAgeLabel: formatExactAge(exact),
    primaryLabel: formatAgeInHours(totalHours),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeInHoursResult,
  pageUrl: string
): string {
  return [
    'Age in Hours Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Current date: ${result.currentDateLabel}`,
    '',
    `Your age in hours: ${result.primaryLabel}`,
    `Days: ${result.totalDays.toLocaleString('en-US')}`,
    `Weeks: ${result.totalWeeks} week${result.totalWeeks === 1 ? '' : 's'} + ${result.remainingDays} day${result.remainingDays === 1 ? '' : 's'}`,
    `Minutes: ${result.totalMinutes.toLocaleString('en-US')}`,
    `Seconds: ${result.totalSeconds.toLocaleString('en-US')}`,
    `Calendar age: ${result.exactAgeLabel}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
