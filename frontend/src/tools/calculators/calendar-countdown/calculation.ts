import {
  compareCalendarDates,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type {
  CalendarCountdownResult,
  CountdownDirection,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { isValidDate, formatLongDate, parseDateOnly, compareCalendarDates };

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

/** UTC calendar-day index for an ISO date-only string. */
export function calendarDayIndex(iso: string): number {
  const p = parseDateOnly(iso);
  if (!p) throw new Error('Invalid date');
  return Math.round(Date.UTC(p.year, p.month - 1, p.day) / 86400000);
}

/**
 * Absolute exclusive calendar-day difference.
 * Same day → 0; reverse order → same magnitude.
 */
export function getCalendarDayDifference(
  fromIso: string,
  toIso: string
): { totalDays: number; direction: CountdownDirection } {
  const fromIdx = calendarDayIndex(fromIso);
  const toIdx = calendarDayIndex(toIso);
  const delta = toIdx - fromIdx;
  if (delta === 0) {
    return { totalDays: 0, direction: 'same-day' };
  }
  return {
    totalDays: Math.abs(delta),
    direction: delta > 0 ? 'forward' : 'backward',
  };
}

export function calculateCalendarCountdown(
  fromIso: string,
  toIso: string
): CalendarCountdownResult {
  const { totalDays, direction } = getCalendarDayDifference(fromIso, toIso);

  const directionLabel =
    direction === 'same-day'
      ? 'Same calendar day'
      : direction === 'forward'
        ? 'From is before To'
        : 'From is after To (countdown absolute)';

  const primaryLabel =
    totalDays === 1 ? '1 day' : `${totalDays.toLocaleString('en-US')} days`;

  return {
    totalDays,
    direction,
    fromDateIso: fromIso,
    toDateIso: toIso,
    fromLabel: formatLongDate(fromIso),
    toLabel: formatLongDate(toIso),
    primaryLabel,
    directionLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: CalendarCountdownResult,
  pageUrl: string
): string {
  return [
    'Calendar Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    `Calendar days: ${result.primaryLabel}`,
    `Direction: ${result.directionLabel}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
