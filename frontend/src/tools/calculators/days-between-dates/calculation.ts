import {
  calculateExactAge,
  calculateTotalWeeks,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import { calendarDayIndex } from '../calendar-countdown/calculation';
import type {
  DaysBetweenDatesResult,
  DaysBetweenDirection,
  DaysBetweenUnit,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { isValidDate, formatLongDate, parseDateOnly, calendarDayIndex };

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

/** Exclusive signed calendar days (To − From). Same day → 0. */
export function exclusiveSignedDays(fromIso: string, toIso: string): number {
  return calendarDayIndex(toIso) - calendarDayIndex(fromIso);
}

/**
 * Inclusive signed days: exclusive ± 1 toward the same sign.
 * Same day → +1 (one inclusive day).
 */
export function inclusiveSignedDays(fromIso: string, toIso: string): number {
  const exclusive = exclusiveSignedDays(fromIso, toIso);
  if (exclusive === 0) return 1;
  return exclusive > 0 ? exclusive + 1 : exclusive - 1;
}

function directionOf(signed: number): DaysBetweenDirection {
  if (signed === 0) return 'same-day';
  return signed > 0 ? 'forward' : 'backward';
}

function formatPrimary(
  unit: DaysBetweenUnit,
  signedDays: number,
  completedWeeks: number,
  remainingDays: number,
  totalMonths: number,
  calendarYears: number
): string {
  const sign = signedDays < 0 ? '−' : '';
  const absDays = Math.abs(signedDays);

  if (unit === 'days') {
    return `${sign}${absDays.toLocaleString('en-US')} day${absDays === 1 ? '' : 's'}`;
  }

  if (unit === 'weeks') {
    const weeksPart = `${sign}${completedWeeks} week${completedWeeks === 1 ? '' : 's'}`;
    if (remainingDays === 0) return weeksPart;
    return `${weeksPart} + ${remainingDays} day${remainingDays === 1 ? '' : 's'}`;
  }

  if (unit === 'months') {
    return `${sign}${totalMonths.toLocaleString('en-US')} month${totalMonths === 1 ? '' : 's'}`;
  }

  return `${sign}${calendarYears.toLocaleString('en-US')} year${calendarYears === 1 ? '' : 's'}`;
}

export function calculateDaysBetweenDates(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean,
  unit: DaysBetweenUnit
): DaysBetweenDatesResult {
  const exclusive = exclusiveSignedDays(fromIso, toIso);
  const signedDays = includeEndDate
    ? inclusiveSignedDays(fromIso, toIso)
    : exclusive;
  const absoluteDays = Math.abs(signedDays);

  // Calendar Y/M/D always on chronological order (exact-age); sign from exclusive.
  const earlier = exclusive <= 0 ? toIso : fromIso;
  const later = exclusive <= 0 ? fromIso : toIso;
  const age =
    exclusive === 0
      ? { years: 0, months: 0, days: 0 }
      : calculateExactAge(earlier, later);
  const totalMonths = age.years * 12 + age.months;

  const { weeks: completedWeeks, remainderDays: remainingDays } =
    calculateTotalWeeks(absoluteDays);

  let convertedValue: number;
  if (unit === 'days') convertedValue = signedDays;
  else if (unit === 'weeks')
    convertedValue =
      signedDays < 0 ? -completedWeeks : completedWeeks;
  else if (unit === 'months')
    convertedValue = exclusive < 0 ? -totalMonths : totalMonths;
  else convertedValue = exclusive < 0 ? -age.years : age.years;

  const direction = directionOf(exclusive);
  const directionLabel =
    direction === 'same-day'
      ? 'Same calendar day'
      : direction === 'forward'
        ? 'From is before To'
        : 'From is after To (signed difference preserved)';

  const countingLabel = includeEndDate
    ? 'Inclusive end date (+1 day)'
    : 'Exclusive (starting day not counted)';

  return {
    signedDays,
    absoluteDays,
    exclusiveSignedDays: exclusive,
    includeEndDate,
    unit,
    direction,
    convertedValue,
    completedWeeks,
    remainingDays,
    calendarYears: age.years,
    calendarMonths: age.months,
    calendarDaysRemainder: age.days,
    totalMonths,
    fromDateIso: fromIso,
    toDateIso: toIso,
    fromLabel: formatLongDate(fromIso),
    toLabel: formatLongDate(toIso),
    primaryLabel: formatPrimary(
      unit,
      signedDays,
      completedWeeks,
      remainingDays,
      totalMonths,
      age.years
    ),
    countingLabel,
    directionLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DaysBetweenDatesResult,
  pageUrl: string
): string {
  return [
    'Days Between Dates Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Time between: ${result.unit}`,
    `Result: ${result.primaryLabel}`,
    `Signed days: ${result.signedDays}`,
    `Exclusive days (To − From): ${result.exclusiveSignedDays}`,
    `Calendar duration: ${result.calendarYears}y ${result.calendarMonths}m ${result.calendarDaysRemainder}d`,
    `Direction: ${result.directionLabel}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
