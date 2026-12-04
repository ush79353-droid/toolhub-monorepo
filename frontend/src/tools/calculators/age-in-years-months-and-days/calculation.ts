import {
  calculateExactAge,
  calculateTotalDays,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '@/tools/calculators/age/calculation';
import type { AgeInYearsMonthsAndDaysResult } from './types';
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

export function calculateTotalElapsedDays(
  birthDate: string,
  referenceDate: string
): number {
  return calculateTotalDays(birthDate, referenceDate, false);
}

export function calculateCompletedYears(
  birthDate: string,
  referenceDate: string
): number {
  return calculateExactAge(birthDate, referenceDate).years;
}

export function calculateRemainingMonths(
  birthDate: string,
  referenceDate: string
): number {
  return calculateExactAge(birthDate, referenceDate).months;
}

export function calculateRemainingDays(
  birthDate: string,
  referenceDate: string
): number {
  return calculateExactAge(birthDate, referenceDate).days;
}

export function calculateChronologicalAge(
  dateOfBirth: string,
  currentDate: string
): AgeInYearsMonthsAndDaysResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(currentDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(currentDate, dateOfBirth) < 0) {
    throw new Error('Current date before birth');
  }

  const exact = calculateExactAge(dateOfBirth, currentDate);
  const totalDays = calculateTotalElapsedDays(dateOfBirth, currentDate);
  const formattedAge = formatExactAge(exact);

  return {
    years: exact.years,
    months: exact.months,
    days: exact.days,
    totalDays,
    totalMonths: exact.years * 12 + exact.months,
    decimalYears: totalDays / MEAN_GREGORIAN_YEAR_DAYS,
    formattedAge,
    birthDateLabel: formatLongDate(dateOfBirth),
    currentDateLabel: formatLongDate(currentDate),
    exactAgeLabel: formattedAge,
    primaryLabel: formattedAge,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeInYearsMonthsAndDaysResult,
  pageUrl: string
): string {
  return [
    'Age in Years, Months, and Days Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Current date: ${result.currentDateLabel}`,
    '',
    `Your age: ${result.formattedAge}`,
    `Years: ${result.years}`,
    `Months: ${result.months}`,
    `Days: ${result.days}`,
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
