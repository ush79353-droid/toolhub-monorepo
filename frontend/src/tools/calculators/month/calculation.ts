import {
  calculateExactAge,
  compareCalendarDates,
  formatLongDate,
  getDaysInMonth,
  isLeapYear,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type { MonthCalculationResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isLeapYear,
  getDaysInMonth,
  isValidDate,
  parseDateOnly,
  formatLongDate,
  compareCalendarDates,
};

export function calculateCompleteMonths(
  startIso: string,
  endIso: string
): number {
  const age = calculateExactAge(startIso, endIso);
  return age.years * 12 + age.months;
}

export function calculateRemainingDays(
  startIso: string,
  endIso: string
): number {
  return calculateExactAge(startIso, endIso).days;
}

/** Month-index difference: (Δyears×12 + Δmonths), ignoring day-of-month. */
export function getCalendarMonthDifference(
  startIso: string,
  endIso: string
): number {
  const a = parseDateOnly(startIso);
  const b = parseDateOnly(endIso);
  if (!a || !b) throw new Error('Invalid date');
  return (b.year - a.year) * 12 + (b.month - a.month);
}

export function calculateMonthsBetweenDates(
  startIso: string,
  endIso: string
): MonthCalculationResult {
  const cmp = compareCalendarDates(startIso, endIso);
  const isReverse = cmp > 0;
  const earlier = isReverse ? endIso : startIso;
  const later = isReverse ? startIso : endIso;

  const completeMonths = calculateCompleteMonths(earlier, later);
  const remainingDays = calculateRemainingDays(earlier, later);
  const totalCalendarMonths = Math.abs(
    getCalendarMonthDifference(startIso, endIso)
  );

  const primaryLabel =
    remainingDays === 0
      ? `${completeMonths} month${completeMonths === 1 ? '' : 's'}`
      : `${completeMonths} complete month${
          completeMonths === 1 ? '' : 's'
        } and ${remainingDays} day${remainingDays === 1 ? '' : 's'}`;

  const secondaryLines = [
    `Starting date: ${formatLongDate(startIso)}`,
    `Ending date: ${formatLongDate(endIso)}`,
    `Complete months: ${completeMonths}`,
    `Remaining days: ${remainingDays}`,
    `Calendar month index difference: ${totalCalendarMonths}`,
  ];
  if (isReverse) {
    secondaryLines.push(
      'Note: ending date is before starting date (duration shown as absolute).'
    );
  }
  if (cmp === 0) {
    secondaryLines.push('Same starting and ending date — zero duration.');
  }

  return {
    totalMonths: completeMonths,
    completeMonths,
    remainingDays,
    totalCalendarMonths,
    isReverse,
    startDate: startIso,
    endDate: endIso,
    startLabel: formatLongDate(startIso),
    endLabel: formatLongDate(endIso),
    primaryLabel,
    secondaryLines,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MonthCalculationResult,
  pageUrl: string
): string {
  return [
    'Month Calculator — Omega Calculators',
    '',
    `Start: ${result.startLabel}`,
    `End: ${result.endLabel}`,
    result.primaryLabel,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
