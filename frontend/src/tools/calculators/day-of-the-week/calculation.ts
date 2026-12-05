import {
  formatLongDate,
  getWeekdayOfBirth,
  isLeapYear,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import { DISCLAIMER, MODEL_NOTE, localTodayIso } from './types';
import type { DayOfWeekResult } from './types';

export {
  isValidDate,
  parseDateOnly,
  isLeapYear,
  formatLongDate,
};

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export function isValidCalendarDate(iso: string): boolean {
  return isValidDate(iso.trim());
}

export function getCurrentLocalDate(): string {
  return localTodayIso();
}

/** UTC weekday index 0=Sunday … 6=Saturday for a validated ISO date. */
export function getWeekdayIndex(iso: string): number {
  const p = parseDateOnly(iso);
  if (!p) throw new Error('Invalid date');
  return new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
}

export function getWeekday(iso: string): string {
  return getWeekdayOfBirth(iso);
}

export function getDayOfWeekResult(selectedIso: string): DayOfWeekResult {
  if (!isValidDate(selectedIso)) throw new Error('Invalid date');
  const p = parseDateOnly(selectedIso)!;
  const weekdayIndex = getWeekdayIndex(selectedIso);
  return {
    selectedDateIso: selectedIso,
    selectedDateLabel: formatLongDate(selectedIso),
    weekday: WEEKDAYS[weekdayIndex]!,
    weekdayIndex,
    year: p.year,
    month: p.month,
    day: p.day,
    isLeapYear: isLeapYear(p.year),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DayOfWeekResult,
  pageUrl: string
): string {
  return [
    'Day of the Week Calculator',
    `Selected date: ${result.selectedDateLabel}`,
    `Day: ${result.weekday}`,
    pageUrl,
  ].join('\n');
}
