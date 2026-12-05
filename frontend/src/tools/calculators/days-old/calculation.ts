import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalWeeks,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type { DaysOldResult, DaysOldUnit } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  parseDateOnly,
  formatLongDate,
  compareCalendarDates,
  calculateExactAge,
  calculateTotalDays,
};

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

function formatPrimary(
  unit: DaysOldUnit,
  totalDays: number,
  completeWeeks: number,
  remainingDays: number,
  totalMonths: number,
  calendarYears: number
): string {
  if (unit === 'days') {
    return `${totalDays.toLocaleString('en-US')} day${totalDays === 1 ? '' : 's'}`;
  }
  if (unit === 'weeks') {
    const weeksPart = `${completeWeeks.toLocaleString('en-US')} week${completeWeeks === 1 ? '' : 's'}`;
    if (remainingDays === 0) return weeksPart;
    return `${weeksPart} + ${remainingDays} day${remainingDays === 1 ? '' : 's'}`;
  }
  if (unit === 'months') {
    return `${totalMonths.toLocaleString('en-US')} month${totalMonths === 1 ? '' : 's'}`;
  }
  return `${calendarYears.toLocaleString('en-US')} year${calendarYears === 1 ? '' : 's'}`;
}

export function calculateDaysOld(
  dateOfBirth: string,
  currentDate: string,
  unit: DaysOldUnit
): DaysOldResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(currentDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(currentDate, dateOfBirth) < 0) {
    throw new Error('Current date before birth');
  }

  const totalDays = calculateTotalDays(dateOfBirth, currentDate, false);
  const { weeks: completeWeeks, remainderDays: remainingDays } =
    calculateTotalWeeks(totalDays);
  const exact = calculateExactAge(dateOfBirth, currentDate);
  const totalMonths = exact.years * 12 + exact.months;

  let selectedValue: number;
  if (unit === 'days') selectedValue = totalDays;
  else if (unit === 'weeks') selectedValue = completeWeeks;
  else if (unit === 'months') selectedValue = totalMonths;
  else selectedValue = exact.years;

  return {
    totalDays,
    completeWeeks,
    remainingDays,
    calendarMonths: exact.months,
    totalMonths,
    calendarYears: exact.years,
    calendarDaysRemainder: exact.days,
    selectedValue,
    unit,
    primaryLabel: formatPrimary(
      unit,
      totalDays,
      completeWeeks,
      remainingDays,
      totalMonths,
      exact.years
    ),
    exactAgeLabel: formatExactAge(exact),
    birthDateLabel: formatLongDate(dateOfBirth),
    currentDateLabel: formatLongDate(currentDate),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DaysOldResult,
  pageUrl: string
): string {
  return [
    'Days Old Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Current date: ${result.currentDateLabel}`,
    `Your age (${result.unit}): ${result.primaryLabel}`,
    `Exact days: ${result.totalDays.toLocaleString('en-US')}`,
    `Weeks: ${result.completeWeeks} + ${result.remainingDays}d`,
    `Calendar age: ${result.exactAgeLabel}`,
    `Completed months: ${result.totalMonths}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
