import {
  calendarDayIndex,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../calendar-countdown/calculation';
import type { DaysUntilJuneResult } from './types';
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

/** Next June 1 on or after `fromIso` (same day returns that Jun 1). */
export function nextJuneFirst(fromIso: string): string {
  const p = parseDateOnly(fromIso);
  if (!p) throw new Error('Invalid date');
  if (p.month < 6 || (p.month === 6 && p.day === 1)) {
    return toIso(p.year, 6, 1);
  }
  return toIso(p.year + 1, 6, 1);
}

export function calculateDaysUntilJune(
  fromIso: string
): DaysUntilJuneResult {
  const targetDateIso = nextJuneFirst(fromIso);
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
    primaryLabel = 'Today is June 1 — 0 days until June!';
  } else if (usesNextYear) {
    primaryLabel = `Only ${totalDays.toLocaleString('en-US')} ${dayWord} until next June!`;
  } else {
    primaryLabel = `Only ${totalDays.toLocaleString('en-US')} ${dayWord} until June!`;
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
  result: DaysUntilJuneResult,
  pageUrl: string
): string {
  return [
    'Days Until June Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `Next June 1: ${result.targetLabel} (${result.targetYear})`,
    `Days until June: ${result.totalDays}`,
    result.primaryLabel,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
