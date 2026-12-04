import {
  calendarDayIndex,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../calendar-countdown/calculation';
import type { DaysUntilValentinesDayResult } from './types';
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

/** Next February 14 on or after `fromIso` (same day returns that Feb 14). */
export function nextValentinesDay(fromIso: string): string {
  const p = parseDateOnly(fromIso);
  if (!p) throw new Error('Invalid date');
  if (p.month < 2 || (p.month === 2 && p.day <= 14)) {
    return toIso(p.year, 2, 14);
  }
  return toIso(p.year + 1, 2, 14);
}

export function calculateDaysUntilValentinesDay(
  fromIso: string
): DaysUntilValentinesDayResult {
  const targetDateIso = nextValentinesDay(fromIso);
  const totalDays =
    calendarDayIndex(targetDateIso) - calendarDayIndex(fromIso);
  if (totalDays < 0) throw new Error('Negative countdown');

  const from = parseDateOnly(fromIso)!;
  const targetYear = parseDateOnly(targetDateIso)!.year;
  const isToday = totalDays === 0;
  const usesNextYear = targetYear > from.year;

  const dayWord = totalDays === 1 ? 'day' : 'days';
  let primaryLabel: string;
  if (isToday) {
    primaryLabel = "Happy Valentine's Day — 0 days until Valentine's Day! ❤️";
  } else if (usesNextYear) {
    primaryLabel = `Only ${totalDays.toLocaleString('en-US')} ${dayWord} until next Valentine's Day! ❤️`;
  } else {
    primaryLabel = `Only ${totalDays.toLocaleString('en-US')} ${dayWord} until Valentine's Day! ❤️`;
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
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DaysUntilValentinesDayResult,
  pageUrl: string
): string {
  return [
    "Days Until Valentine's Day Calculator — Omega Calculators",
    '',
    `From: ${result.fromLabel}`,
    `Next Valentine's Day: ${result.targetLabel} (${result.targetYear})`,
    `Days until Valentine's Day: ${result.totalDays}`,
    result.primaryLabel,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
