/**
 * Days-alive engine — exclusive calendar days via age calculateTotalDays.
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
import type { DaysAliveResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  compareCalendarDates,
  calculateTotalDays,
  formatLongDate,
};

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function calculateDaysAlive(
  dateOfBirth: string,
  calculateOn: string
): DaysAliveResult {
  if (!isValidDate(dateOfBirth) || !isValidDate(calculateOn)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(calculateOn, dateOfBirth) < 0) {
    throw new Error('Calculate-on before birth');
  }

  const totalDays = calculateTotalDays(dateOfBirth, calculateOn, false);
  const { weeks: completeWeeks, remainderDays: remainingDays } =
    calculateTotalWeeks(totalDays);
  const exact = calculateExactAge(dateOfBirth, calculateOn);
  const totalMonths = exact.years * 12 + exact.months;

  return {
    totalDays,
    completeWeeks,
    remainingDays,
    calendarYears: exact.years,
    calendarMonths: exact.months,
    calendarDaysRemainder: exact.days,
    totalMonths,
    primaryLabel: `${totalDays.toLocaleString('en-US')} day${totalDays === 1 ? '' : 's'}`,
    exactAgeLabel: formatExactAge(exact),
    birthDateLabel: formatLongDate(dateOfBirth),
    calculateOnLabel: formatLongDate(calculateOn),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DaysAliveResult,
  pageUrl: string
): string {
  return [
    'How Many Days Have I Been Alive Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Calculate age on: ${result.calculateOnLabel}`,
    `You have been alive for: ${result.primaryLabel}`,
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
