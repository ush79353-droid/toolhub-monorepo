import {
  anniversaryInYearFeb28,
  isLeapYear,
} from '@/tools/calculators/birthday/calculation';
import type { BirthdayCountdownResult } from './types';
import { DISCLAIMER, MODEL_NOTE, pad2 } from './types';

export { anniversaryInYearFeb28, isLeapYear };

/** Parse datetime-local as local wall time → epoch ms. */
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

/**
 * Next birthday occurrence at preferred local time.
 * Feb 29 → Feb 28 in non-leap years (Birthday Calculator convention).
 * If the anniversary date/time is still ahead of `from`, use this year; else next year.
 */
export function getNextBirthday(
  month: number,
  day: number,
  from: Date,
  preferredTime?: { hour: number; minute: number; second: number }
): Date {
  const hour = preferredTime?.hour ?? from.getHours();
  const minute = preferredTime?.minute ?? from.getMinutes();
  const second = preferredTime?.second ?? from.getSeconds();

  const build = (year: number): Date => {
    const ann = anniversaryInYearFeb28(month, day, year);
    return new Date(year, ann.month - 1, ann.day, hour, minute, second);
  };

  let year = from.getFullYear();
  let candidate = build(year);
  if (candidate.getTime() <= from.getTime()) {
    year += 1;
    candidate = build(year);
  }
  return candidate;
}

export function calculateRemainingTime(
  fromMs: number,
  targetMs: number
): BirthdayCountdownResult {
  const diff = targetMs - fromMs;
  const isExpired = diff <= 0;
  const totalMilliseconds = isExpired ? 0 : diff;
  const totalSeconds = Math.floor(totalMilliseconds / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const totalDays = totalMilliseconds / 86400000;

  const formattedCountdown = isExpired
    ? 'Happy Birthday!'
    : `${days} day${days === 1 ? '' : 's'}, ${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;

  return {
    totalMilliseconds,
    totalSeconds,
    totalDays,
    days,
    hours,
    minutes,
    seconds,
    isExpired,
    isValid: true,
    formattedCountdown,
    statusMessage: isExpired
      ? 'Happy Birthday! Your countdown has ended.'
      : `Your birthday is in ${days} day${days === 1 ? '' : 's'}, ${hours} hour${hours === 1 ? '' : 's'}, ${minutes} minute${minutes === 1 ? '' : 's'}, and ${seconds} second${seconds === 1 ? '' : 's'}.`,
    fromLabel: formatLocalDateTimeLabel(fromMs),
    toLabel: formatLocalDateTimeLabel(targetMs),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateBirthdayCountdown(
  fromIsoLocal: string,
  toIsoLocal: string
): BirthdayCountdownResult {
  const fromMs = parseLocalDateTime(fromIsoLocal);
  const toMs = parseLocalDateTime(toIsoLocal);
  if (fromMs == null || toMs == null) {
    throw new Error('Invalid datetime');
  }
  return calculateRemainingTime(fromMs, toMs);
}

export function formatResultSummary(
  result: BirthdayCountdownResult,
  pageUrl: string
): string {
  return [
    'Birthday Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    '',
    result.statusMessage,
    `Days: ${result.days}`,
    `Hours: ${result.hours}`,
    `Minutes: ${result.minutes}`,
    `Seconds: ${result.seconds}`,
    `Total seconds remaining: ${result.totalSeconds.toLocaleString('en-US')}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
