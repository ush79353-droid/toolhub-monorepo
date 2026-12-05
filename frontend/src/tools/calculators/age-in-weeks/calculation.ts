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
import type { AgeInWeeksResult } from './types';
import {
  APPROX_WEEKS_PER_MONTH,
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
  APPROX_WEEKS_PER_MONTH,
};

export function getElapsedDays(startDate: string, endDate: string): number {
  return calculateTotalDays(startDate, endDate, false);
}

export function getDecimalWeeks(totalDays: number): number {
  return totalDays / 7;
}

export function getCompletedWeeks(totalDays: number): {
  weeks: number;
  remainingDays: number;
} {
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  return { weeks, remainingDays: remainderDays };
}

export function formatAgeInWeeks(decimalWeeks: number): string {
  if (decimalWeeks === 0) return '0 weeks';
  const rounded =
    Math.abs(decimalWeeks - Math.round(decimalWeeks)) < 1e-12
      ? Math.round(decimalWeeks).toLocaleString('en-US')
      : decimalWeeks.toLocaleString('en-US', {
          maximumFractionDigits: 6,
          minimumFractionDigits: 0,
        });
  return `${rounded} week${decimalWeeks === 1 ? '' : 's'}`;
}

export function calculateAgeInWeeks(
  dateOfBirth: string,
  currentDate: string
): AgeInWeeksResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(currentDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(currentDate, dateOfBirth) < 0) {
    throw new Error('Current date before birth');
  }

  const totalDays = getElapsedDays(dateOfBirth, currentDate);
  const decimalWeeks = getDecimalWeeks(totalDays);
  const { weeks: completedWeeks, remainingDays } =
    getCompletedWeeks(totalDays);
  const exact = calculateExactAge(dateOfBirth, currentDate);

  return {
    totalDays,
    decimalWeeks,
    completedWeeks,
    remainingDays,
    totalMonths: exact.years * 12 + exact.months,
    completedYears: exact.years,
    remainingMonths: exact.months,
    remainingDaysInAge: exact.days,
    approxMonths: decimalWeeks / APPROX_WEEKS_PER_MONTH,
    birthDateLabel: formatLongDate(dateOfBirth),
    currentDateLabel: formatLongDate(currentDate),
    exactAgeLabel: formatExactAge(exact),
    primaryLabel: formatAgeInWeeks(decimalWeeks),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeInWeeksResult,
  pageUrl: string
): string {
  return [
    'Age in Weeks Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Current date: ${result.currentDateLabel}`,
    '',
    `Your age in weeks: ${result.primaryLabel}`,
    `Completed weeks: ${result.completedWeeks.toLocaleString('en-US')} + ${result.remainingDays} day${result.remainingDays === 1 ? '' : 's'}`,
    `Elapsed days: ${result.totalDays.toLocaleString('en-US')}`,
    `Calendar age: ${result.exactAgeLabel}`,
    `Completed calendar months: ${result.totalMonths}`,
    `Approx. months (weeks÷4.345): ${result.approxMonths.toFixed(2)}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
