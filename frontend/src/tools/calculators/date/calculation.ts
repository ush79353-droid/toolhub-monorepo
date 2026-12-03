import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalHours,
  calculateTotalMinutes,
  calculateTotalWeeks,
  compareCalendarDates,
  formatLongDate,
  getWeekdayOfBirth,
  isLeapYear,
  isValidDate,
  parseDateOnly,
  getDaysInMonth,
} from '../age/calculation';
import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  calculateCalendarDate,
  subtractDays,
  subtractMonths,
  subtractWeeks,
  subtractYears,
} from '../calendar/calculation';
import type {
  DateCalcMode,
  DateCalculatorResult,
  DateOperation,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  parseDateOnly,
  formatLongDate,
  isLeapYear,
  getDaysInMonth,
  addDays,
  subtractDays,
  addWeeks,
  subtractWeeks,
  addMonths,
  subtractMonths,
  addYears,
  subtractYears,
};

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function getDayOfWeek(iso: string): string {
  return getWeekdayOfBirth(iso);
}

export function formatDate(iso: string): string {
  return formatLongDate(iso);
}

export function isValidCalendarDate(iso: string): boolean {
  return isValidDate(iso);
}

export function getCalendarDaysInMonth(year: number, month1to12: number): number {
  return getDaysInMonth(year, month1to12);
}

export function addDateDuration(
  startIso: string,
  years: number,
  months: number,
  weeks: number,
  days: number
): string {
  return calculateCalendarDate(startIso, 'add', years, months, weeks, days);
}

export function subtractDateDuration(
  startIso: string,
  years: number,
  months: number,
  weeks: number,
  days: number
): string {
  return calculateCalendarDate(startIso, 'subtract', years, months, weeks, days);
}

export function calculateDateDifference(
  startIso: string,
  endIso: string
): { years: number; months: number; days: number } {
  const earlier =
    compareCalendarDates(startIso, endIso) <= 0 ? startIso : endIso;
  const later =
    compareCalendarDates(startIso, endIso) <= 0 ? endIso : startIso;
  return calculateExactAge(earlier, later);
}

function dayTotals(
  startIso: string,
  endIso: string,
  includeEndDate: boolean
): {
  totalDays: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalHours: number;
  totalMinutes: number;
} {
  const earlier =
    compareCalendarDates(startIso, endIso) <= 0 ? startIso : endIso;
  const later =
    compareCalendarDates(startIso, endIso) <= 0 ? endIso : startIso;
  const totalDays = calculateTotalDays(earlier, later, includeEndDate);
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  return {
    totalDays,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalHours: calculateTotalHours(totalDays),
    totalMinutes: calculateTotalMinutes(totalDays),
  };
}

export function calculateDateAddSubtract(
  startIso: string,
  operation: DateOperation,
  years: number,
  months: number,
  weeks: number,
  days: number
): DateCalculatorResult {
  const resulting =
    operation === 'add'
      ? addDateDuration(startIso, years, months, weeks, days)
      : subtractDateDuration(startIso, years, months, weeks, days);
  const totals = dayTotals(startIso, resulting, false);
  const startP = parseDateOnly(startIso)!;
  const endP = parseDateOnly(resulting)!;
  return {
    mode: 'add-subtract',
    startDateIso: startIso,
    startDateLabel: formatLongDate(startIso),
    startWeekday: getDayOfWeek(startIso),
    resultingDateIso: resulting,
    resultingDateLabel: formatLongDate(resulting),
    resultingWeekday: getDayOfWeek(resulting),
    operation,
    years,
    months,
    weeks,
    days,
    totalDays: totals.totalDays,
    totalWeeks: totals.totalWeeks,
    weekRemainderDays: totals.weekRemainderDays,
    totalMonths: years * 12 + months,
    totalHours: totals.totalHours,
    totalMinutes: totals.totalMinutes,
    includeEndDate: false,
    crossesYearBoundary: startP.year !== endP.year,
    primaryLabel: `${getDayOfWeek(resulting)}, ${formatLongDate(resulting)}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateDateDaysMode(
  startIso: string,
  operation: DateOperation,
  days: number
): DateCalculatorResult {
  return calculateDateAddSubtract(startIso, operation, 0, 0, 0, days);
}

export function calculateDateDifferenceMode(
  startIso: string,
  endIso: string,
  includeEndDate: boolean
): DateCalculatorResult {
  const age = calculateDateDifference(startIso, endIso);
  const totals = dayTotals(startIso, endIso, includeEndDate);
  const totalMonths = age.years * 12 + age.months;
  const startP = parseDateOnly(startIso)!;
  const endP = parseDateOnly(endIso)!;
  return {
    mode: 'difference',
    startDateIso: startIso,
    startDateLabel: formatLongDate(startIso),
    startWeekday: getDayOfWeek(startIso),
    endDateIso: endIso,
    endDateLabel: formatLongDate(endIso),
    endWeekday: getDayOfWeek(endIso),
    years: age.years,
    months: age.months,
    weeks: totals.totalWeeks,
    days: age.days,
    totalDays: totals.totalDays,
    totalWeeks: totals.totalWeeks,
    weekRemainderDays: totals.weekRemainderDays,
    totalMonths,
    totalHours: totals.totalHours,
    totalMinutes: totals.totalMinutes,
    includeEndDate,
    crossesYearBoundary: startP.year !== endP.year,
    primaryLabel: `${age.years} year${age.years === 1 ? '' : 's'}, ${age.months} month${age.months === 1 ? '' : 's'}, ${age.days} day${age.days === 1 ? '' : 's'}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DateCalculatorResult,
  pageUrl: string
): string {
  const lines = [
    'Date Calculator — Omega Calculators',
    '',
    `Calculation mode: ${result.mode}`,
    `Start date: ${result.startDateLabel} (${result.startWeekday})`,
  ];
  if (result.mode === 'difference') {
    lines.push(
      `End date: ${result.endDateLabel} (${result.endWeekday})`,
      `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
      '',
      `Calendar duration: ${result.primaryLabel}`,
      `Total days: ${result.totalDays.toLocaleString('en-US')}`,
      `Total weeks: ${result.totalWeeks.toLocaleString('en-US')}`,
      `Total months: ${result.totalMonths.toLocaleString('en-US')}`,
      `Total hours: ${result.totalHours.toLocaleString('en-US')}`,
      `Total minutes: ${result.totalMinutes.toLocaleString('en-US')}`
    );
  } else {
    lines.push(
      `Operation: ${result.operation === 'add' ? 'Add' : 'Subtract'}`,
      `Duration: ${result.years}y ${result.months}m ${result.weeks}w ${result.days}d`,
      '',
      `Resulting date: ${result.primaryLabel}`,
      `Signed span days: ${result.totalDays.toLocaleString('en-US')}`
    );
  }
  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}

export type { DateCalcMode, DateOperation };
