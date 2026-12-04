import {
  calendarDayIndex,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../calendar-countdown/calculation';
import type { DaysUntilDecemberResult } from './types';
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

/** Next December 1 on or after `fromIso` (same day returns that Dec 1). */
export function nextDecemberFirst(fromIso: string): string {
  const p = parseDateOnly(fromIso);
  if (!p) throw new Error('Invalid date');
  // month 12 day 1 → same year; after Dec 1 → next year
  if (p.month < 12 || (p.month === 12 && p.day === 1)) {
    return toIso(p.year, 12, 1);
  }
  return toIso(p.year + 1, 12, 1);
}

export function calculateDaysUntilDecember(
  fromIso: string
): DaysUntilDecemberResult {
  const targetDateIso = nextDecemberFirst(fromIso);
  const totalDays =
    calendarDayIndex(targetDateIso) - calendarDayIndex(fromIso);
  if (totalDays < 0) throw new Error('Negative countdown');

  const targetYear = parseDateOnly(targetDateIso)!.year;
  const isToday = totalDays === 0;

  const dayWord = totalDays === 1 ? 'day' : 'days';
  const primaryLabel = isToday
    ? 'Today is December 1 — 0 days until December!'
    : `Only ${totalDays.toLocaleString('en-US')} ${dayWord} until next December!`;

  return {
    totalDays,
    targetDateIso,
    targetYear,
    isToday,
    fromDateIso: fromIso,
    fromLabel: formatLongDate(fromIso),
    targetLabel: formatLongDate(targetDateIso),
    primaryLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DaysUntilDecemberResult,
  pageUrl: string
): string {
  return [
    'Days Until December Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `Next December 1: ${result.targetLabel} (${result.targetYear})`,
    `Days until December: ${result.totalDays}`,
    result.primaryLabel,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
