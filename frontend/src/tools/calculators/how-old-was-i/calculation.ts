/**
 * How-old-was-I engine — exact-age + exclusive days via shared age helpers.
 */

import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalWeeks,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  isValidDate,
} from '../age/calculation';
import type { HowOldWasIResult, ResultFormat } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  compareCalendarDates,
  calculateExactAge,
  calculateTotalDays,
  formatLongDate,
};

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

function formatPrimary(
  format: ResultFormat,
  years: number,
  months: number,
  days: number,
  totalMonths: number,
  totalDays: number,
  completeWeeks: number,
  remainingDays: number
): string {
  if (format === 'ymd') {
    return `${years} year${years === 1 ? '' : 's'} / ${months} month${months === 1 ? '' : 's'} / ${days} day${days === 1 ? '' : 's'}`;
  }
  if (format === 'months') {
    return `${totalMonths.toLocaleString('en-US')} month${totalMonths === 1 ? '' : 's'}`;
  }
  if (format === 'weeks') {
    const w = `${completeWeeks.toLocaleString('en-US')} week${completeWeeks === 1 ? '' : 's'}`;
    if (remainingDays === 0) return w;
    return `${w} + ${remainingDays} day${remainingDays === 1 ? '' : 's'}`;
  }
  return `${totalDays.toLocaleString('en-US')} day${totalDays === 1 ? '' : 's'}`;
}

export function calculateHowOldWasI(
  dateOfBirth: string,
  calculateOn: string,
  format: ResultFormat
): HowOldWasIResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(calculateOn)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(calculateOn, dateOfBirth) < 0) {
    throw new Error('Calculate-on before birth');
  }

  const exact = calculateExactAge(dateOfBirth, calculateOn);
  const totalDays = calculateTotalDays(dateOfBirth, calculateOn, false);
  const { weeks: completeWeeks, remainderDays: remainingDays } =
    calculateTotalWeeks(totalDays);
  const totalMonths = exact.years * 12 + exact.months;

  return {
    years: exact.years,
    months: exact.months,
    days: exact.days,
    totalMonths,
    totalDays,
    completeWeeks,
    remainingDays,
    format,
    primaryLabel: formatPrimary(
      format,
      exact.years,
      exact.months,
      exact.days,
      totalMonths,
      totalDays,
      completeWeeks,
      remainingDays
    ),
    exactAgeLabel: formatExactAge(exact),
    birthDateLabel: formatLongDate(dateOfBirth),
    calculateOnLabel: formatLongDate(calculateOn),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: HowOldWasIResult,
  pageUrl: string
): string {
  return [
    'How Old Was I Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Calculate age on: ${result.calculateOnLabel}`,
    `Result (${result.format}): ${result.primaryLabel}`,
    `Exact age: ${result.exactAgeLabel}`,
    `Total days: ${result.totalDays.toLocaleString('en-US')}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
