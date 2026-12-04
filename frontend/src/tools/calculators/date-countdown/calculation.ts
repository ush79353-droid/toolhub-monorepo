import {
  calculateExactAge,
  calculateTotalWeeks,
} from '@/tools/calculators/age/calculation';
import type { DateCountdownResult } from './types';
import { DISCLAIMER, MODEL_NOTE, pad2 } from './types';

/** Parse datetime-local as local wall time → epoch ms. Never treat as UTC. */
export function parseLocalDateTime(raw: string): number | null {
  const s = raw.trim();
  if (!s) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(s);
  if (!m) {
    const fallback = Date.parse(s);
    return Number.isFinite(fallback) ? fallback : null;
  }
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const hour = Number(m[4]);
  const minute = Number(m[5]);
  const second = m[6] ? Number(m[6]) : 0;
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (hour > 23 || minute > 59 || second > 59) return null;
  const dt = new Date(year, month - 1, day, hour, minute, second);
  if (
    dt.getFullYear() !== year ||
    dt.getMonth() !== month - 1 ||
    dt.getDate() !== day
  ) {
    return null;
  }
  const ms = dt.getTime();
  return Number.isFinite(ms) ? ms : null;
}

export function formatLocalDateTimeLabel(ms: number): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date(ms));
}

export function toDateOnlyIso(ms: number): string {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function getClockComponents(totalMilliseconds: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const safe = Math.max(0, totalMilliseconds);
  const totalSeconds = Math.floor(safe / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function calculateTotalSecondsMs(
  fromMs: number,
  toMs: number
): number {
  return Math.abs(toMs - fromMs) / 1000;
}

export function formatCountdown(parts: {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}): string {
  return [
    `${parts.days} day${parts.days === 1 ? '' : 's'}`,
    `${parts.hours} hour${parts.hours === 1 ? '' : 's'}`,
    `${parts.minutes} minute${parts.minutes === 1 ? '' : 's'}`,
    `${parts.seconds} second${parts.seconds === 1 ? '' : 's'}`,
  ].join(', ');
}

export function calculateDateDifference(
  fromMs: number,
  toMs: number
): DateCountdownResult {
  const isPast = toMs < fromMs;
  const isZero = toMs === fromMs;
  const totalMilliseconds = Math.abs(toMs - fromMs);
  const clock = getClockComponents(totalMilliseconds);
  const totalSeconds = totalMilliseconds / 1000;
  const totalMinutes = totalMilliseconds / 60000;
  const totalHours = totalMilliseconds / 3600000;
  const totalDays = totalMilliseconds / 86400000;
  const { weeks, remainderDays } = calculateTotalWeeks(clock.days);

  const earlierIso = toDateOnlyIso(Math.min(fromMs, toMs));
  const laterIso = toDateOnlyIso(Math.max(fromMs, toMs));
  const calendar = calculateExactAge(earlierIso, laterIso);

  const formattedResult = formatCountdown(clock);

  const statusLabel = isZero
    ? 'Zero duration — From and To are the same.'
    : isPast
      ? 'Target is in the past — showing elapsed duration.'
      : 'Countdown remaining until the target.';

  return {
    isValid: true,
    isPast,
    isZero,
    totalMilliseconds,
    totalSeconds,
    totalMinutes,
    totalHours,
    totalDays,
    days: clock.days,
    hours: clock.hours,
    minutes: clock.minutes,
    seconds: clock.seconds,
    weeks,
    remainingDaysAfterWeeks: remainderDays,
    years: calendar.years,
    months: calendar.months,
    calendarDays: calendar.days,
    formattedResult,
    fromLabel: formatLocalDateTimeLabel(fromMs),
    toLabel: formatLocalDateTimeLabel(toMs),
    statusLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DateCountdownResult,
  pageUrl: string
): string {
  return [
    'Date Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    result.statusLabel,
    '',
    result.formattedResult,
    '',
    `Calendar: ${result.years}y ${result.months}m ${result.calendarDays}d`,
    `Weeks: ${result.weeks} (+ ${result.remainingDaysAfterWeeks} days)`,
    `Total days: ${result.totalDays}`,
    `Total hours: ${result.totalHours}`,
    `Total minutes: ${result.totalMinutes}`,
    `Total seconds: ${result.totalSeconds}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
