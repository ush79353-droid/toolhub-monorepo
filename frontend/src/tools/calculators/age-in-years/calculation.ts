import {
  calculateExactAge,
  calculateTotalDays,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '@/tools/calculators/age/calculation';
import type { AgeInYearsResult } from './types';
import {
  DISCLAIMER,
  MEAN_GREGORIAN_YEAR_DAYS,
  MODEL_NOTE,
} from './types';

export {
  isValidDate,
  parseDateOnly,
  formatLongDate,
  compareCalendarDates,
  calculateExactAge,
  calculateTotalDays,
  MEAN_GREGORIAN_YEAR_DAYS,
};

export function getElapsedDays(startDate: string, endDate: string): number {
  return calculateTotalDays(startDate, endDate, false);
}

export function getCompletedYears(
  dateOfBirth: string,
  currentDate: string
): number {
  return calculateExactAge(dateOfBirth, currentDate).years;
}

export function getRemainingMonths(
  dateOfBirth: string,
  currentDate: string
): number {
  return calculateExactAge(dateOfBirth, currentDate).months;
}

export function getRemainingDays(
  dateOfBirth: string,
  currentDate: string
): number {
  return calculateExactAge(dateOfBirth, currentDate).days;
}

/** Prefer compact “N years” on anniversary; otherwise full Y/M/D. */
export function formatAgeInYears(exact: {
  years: number;
  months: number;
  days: number;
}): string {
  if (exact.months === 0 && exact.days === 0) {
    return `${exact.years.toLocaleString('en-US')} year${exact.years === 1 ? '' : 's'}`;
  }
  return formatExactAge(exact);
}

export function calculateAgeInYears(
  dateOfBirth: string,
  currentDate: string
): AgeInYearsResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(currentDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(currentDate, dateOfBirth) < 0) {
    throw new Error('Current date before birth');
  }

  const exact = calculateExactAge(dateOfBirth, currentDate);
  const totalDays = getElapsedDays(dateOfBirth, currentDate);
  const primaryLabel = formatAgeInYears(exact);

  return {
    totalDays,
    totalMonths: exact.years * 12 + exact.months,
    completedYears: exact.years,
    remainingMonths: exact.months,
    remainingDays: exact.days,
    decimalYears: totalDays / MEAN_GREGORIAN_YEAR_DAYS,
    birthDateLabel: formatLongDate(dateOfBirth),
    currentDateLabel: formatLongDate(currentDate),
    exactAgeLabel: formatExactAge(exact),
    primaryLabel,
    ageLabel: primaryLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeInYearsResult,
  pageUrl: string
): string {
  return [
    'Age in Years Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Current date: ${result.currentDateLabel}`,
    '',
    `Your age: ${result.primaryLabel}`,
    `Chronological: ${result.exactAgeLabel}`,
    `Completed years: ${result.completedYears}`,
    `Remaining months: ${result.remainingMonths}`,
    `Remaining days: ${result.remainingDays}`,
    `Elapsed days: ${result.totalDays.toLocaleString('en-US')}`,
    `Completed calendar months: ${result.totalMonths.toLocaleString('en-US')}`,
    `Approx. decimal years (days÷365.2425): ${result.decimalYears.toFixed(4)}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
