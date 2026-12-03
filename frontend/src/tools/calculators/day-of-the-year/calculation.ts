import {
  formatLongDate,
  getWeekdayOfBirth,
  isLeapYear,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type { DayOfYearResult, PresentDateInfo } from './types';
import { DISCLAIMER, MODEL_NOTE, localTodayIso } from './types';

export {
  isValidDate,
  parseDateOnly,
  isLeapYear,
  formatLongDate,
};

export function validateDate(raw: string): boolean {
  return isValidDate(raw.trim());
}

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function isValidCalendarDate(iso: string): boolean {
  return isValidDate(iso);
}

export function getCurrentLocalDate(): string {
  return localTodayIso();
}

export function getDaysInYear(year: number): number {
  return isLeapYear(year) ? 366 : 365;
}

export function getWeekday(iso: string): string {
  return getWeekdayOfBirth(iso);
}

/** 1-based ordinal day within the date's Gregorian year. */
export function getDayOfYear(iso: string): number {
  const p = parseDateOnly(iso);
  if (!p) throw new Error('Invalid date');
  const start = Date.UTC(p.year, 0, 1);
  const cur = Date.UTC(p.year, p.month - 1, p.day);
  return Math.round((cur - start) / 86400000) + 1;
}

export function getDaysRemaining(iso: string): number {
  const p = parseDateOnly(iso);
  if (!p) throw new Error('Invalid date');
  return getDaysInYear(p.year) - getDayOfYear(iso);
}

function ordinalSuffix(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export function getDayOfYearResult(selectedIso: string): DayOfYearResult {
  if (!isValidDate(selectedIso)) throw new Error('Invalid date');
  const p = parseDateOnly(selectedIso)!;
  const dayOfYear = getDayOfYear(selectedIso);
  const totalDaysInYear = getDaysInYear(p.year);
  const daysRemaining = totalDaysInYear - dayOfYear;
  const progressPercent = Math.round((dayOfYear / totalDaysInYear) * 1000) / 10;

  return {
    selectedDateIso: selectedIso,
    selectedDateLabel: formatLongDate(selectedIso),
    weekday: getWeekday(selectedIso),
    dayOfYear,
    totalDaysInYear,
    daysRemaining,
    daysElapsed: dayOfYear,
    isLeapYear: isLeapYear(p.year),
    year: p.year,
    month: p.month,
    day: p.day,
    progressPercent,
    ordinalLabel: `This is day ${dayOfYear} of the year ${p.year} (${ordinalSuffix(dayOfYear)} day).`,
    remainingLabel:
      daysRemaining === 0
        ? `There are 0 days left in ${p.year}.`
        : `There ${daysRemaining === 1 ? 'is' : 'are'} ${daysRemaining} day${
            daysRemaining === 1 ? '' : 's'
          } left in ${p.year}.`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function getPresentDateInfo(
  todayIso = getCurrentLocalDate()
): PresentDateInfo {
  const r = getDayOfYearResult(todayIso);
  return {
    dateIso: todayIso,
    dateLabel: `${r.weekday}, ${r.selectedDateLabel}`,
    weekday: r.weekday,
    dayOfYear: r.dayOfYear,
    totalDaysInYear: r.totalDaysInYear,
    daysRemaining: r.daysRemaining,
    isLeapYear: r.isLeapYear,
    year: r.year,
    summaryLine: `This date is the ${ordinalSuffix(r.dayOfYear)} day of the year.`,
    remainingLine: r.remainingLabel,
  };
}

export function formatResultSummary(
  result: DayOfYearResult,
  pageUrl: string
): string {
  return [
    'Day of the Year Calculator — Omega Calculators',
    '',
    `Selected date: ${result.weekday}, ${result.selectedDateLabel}`,
    `Day number: ${result.dayOfYear}`,
    `Total days in ${result.year}: ${result.totalDaysInYear}`,
    `Days remaining: ${result.daysRemaining}`,
    `Leap year: ${result.isLeapYear ? 'Yes' : 'No'}`,
    `Progress: ${result.progressPercent}%`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
