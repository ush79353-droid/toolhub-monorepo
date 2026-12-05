import {
  calendarDayIndex,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../calendar-countdown/calculation';
import type { ChristmasCountdownResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { isValidDate, formatLongDate, parseDateOnly, calendarDayIndex };

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

function toIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** December 25 of a given Gregorian year. */
export function getChristmasDate(year: number): string {
  return toIso(year, 12, 25);
}

/** Next Dec 25 on or after `fromIso` (same day returns that Dec 25). */
export function getNextChristmas(fromIso: string): string {
  const p = parseDateOnly(fromIso);
  if (!p) throw new Error('Invalid date');
  if (p.month < 12 || (p.month === 12 && p.day <= 25)) {
    return getChristmasDate(p.year);
  }
  return getChristmasDate(p.year + 1);
}

export function christmasWeekdayName(iso: string): string {
  const p = parseDateOnly(iso);
  if (!p) throw new Error('Invalid date');
  const names = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ] as const;
  const dow = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
  return names[dow]!;
}

export function calculateDaysUntilChristmas(
  fromIso: string
): ChristmasCountdownResult {
  const targetDateIso = getNextChristmas(fromIso);
  const totalDays =
    calendarDayIndex(targetDateIso) - calendarDayIndex(fromIso);
  if (totalDays < 0) throw new Error('Negative countdown');

  const from = parseDateOnly(fromIso)!;
  const targetYear = parseDateOnly(targetDateIso)!.year;
  const isToday = totalDays === 0;
  const usesNextYear = targetYear > from.year;
  const weekdayLabel = christmasWeekdayName(targetDateIso);

  const dayWord = totalDays === 1 ? 'day' : 'days';
  let primaryLabel: string;
  if (isToday) {
    primaryLabel = 'Christmas is today! 🎄🎁';
  } else if (usesNextYear) {
    primaryLabel = `Only ${totalDays.toLocaleString('en-US')} ${dayWord} until Christmas ${targetYear}! 🎄🎁`;
  } else {
    primaryLabel = `Only ${totalDays.toLocaleString('en-US')} ${dayWord} until Christmas! 🎄🎁`;
  }

  return {
    totalDays,
    targetDateIso,
    targetYear,
    isToday,
    usesNextYear,
    fromDateIso: fromIso,
    fromLabel: formatLongDate(fromIso),
    targetLabel: formatLongDate(targetDateIso),
    primaryLabel,
    weekdayLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatCountdownResult(days: number): string {
  if (days === 0) return 'Christmas is today! 🎄🎁';
  const dayWord = days === 1 ? 'day' : 'days';
  return `Only ${days.toLocaleString('en-US')} ${dayWord} until Christmas! 🎄🎁`;
}

export function formatResultSummary(
  result: ChristmasCountdownResult,
  pageUrl: string
): string {
  return [
    'Christmas Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `Next Christmas: ${result.targetLabel} (${result.weekdayLabel})`,
    `Days until Christmas: ${result.totalDays}`,
    result.primaryLabel,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
