import type { TimeCalculationResult, TimeDuration } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const SEC_H = 3600;
const SEC_M = 60;
const SEC_D = 86400;

export function timeToSeconds(time: TimeDuration): number {
  const { hours, minutes, seconds } = time;
  if (![hours, minutes, seconds].every((n) => Number.isFinite(n))) {
    throw new Error('Non-finite');
  }
  if (hours < 0 || minutes < 0 || seconds < 0) {
    throw new Error('Negative component');
  }
  if (
    hours !== Math.trunc(hours) ||
    minutes !== Math.trunc(minutes) ||
    seconds !== Math.trunc(seconds)
  ) {
    throw new Error('Non-integer component');
  }
  if (minutes > 59 || seconds > 59) {
    throw new Error('Minutes/seconds out of range');
  }
  return hours * SEC_H + minutes * SEC_M + seconds;
}

export function secondsToTime(totalSeconds: number): TimeCalculationResult {
  if (!Number.isFinite(totalSeconds)) {
    throw new Error('Invalid seconds');
  }
  const isNegative = totalSeconds < 0;
  const absSeconds = Math.abs(Math.trunc(totalSeconds));
  const days = Math.floor(absSeconds / SEC_D);
  const rem = absSeconds % SEC_D;
  const hours = Math.floor(rem / SEC_H);
  const minutes = Math.floor((rem % SEC_H) / SEC_M);
  const seconds = rem % SEC_M;
  const formatted = formatTime({
    days,
    hours,
    minutes,
    seconds,
    isNegative,
  });
  const formattedCompact = `${isNegative ? '−' : ''}${days > 0 ? `${days}d ` : ''}${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return {
    totalSeconds: Math.trunc(totalSeconds),
    absSeconds,
    days,
    hours,
    minutes,
    seconds,
    isNegative,
    formatted,
    formattedCompact,
    primaryLabel: formatted,
    secondaryLines: [
      `Signed seconds: ${Math.trunc(totalSeconds).toLocaleString('en-US')}`,
      `Absolute: ${absSeconds.toLocaleString('en-US')} s`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatTime(parts: {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isNegative: boolean;
}): string {
  const sign = parts.isNegative ? '−' : '';
  const dayPart =
    parts.days > 0
      ? `${parts.days} day${parts.days === 1 ? '' : 's'} `
      : '';
  return `${sign}${dayPart}${parts.hours} hrs ${parts.minutes} min ${parts.seconds} sec`;
}

export function validateTime(time: TimeDuration): boolean {
  try {
    timeToSeconds(time);
    return true;
  } catch {
    return false;
  }
}

export function addTime(times: TimeDuration[]): TimeCalculationResult {
  let total = 0;
  for (const t of times) total += timeToSeconds(t);
  const r = secondsToTime(total);
  r.secondaryLines = [
    `Added ${times.length} duration${times.length === 1 ? '' : 's'}`,
    ...r.secondaryLines,
  ];
  return r;
}

export function subtractTime(
  time1: TimeDuration,
  time2: TimeDuration
): TimeCalculationResult {
  const r = secondsToTime(timeToSeconds(time1) - timeToSeconds(time2));
  r.secondaryLines = [
    r.isNegative
      ? 'Negative: second duration is longer (inputs not swapped)'
      : 'Positive or zero difference',
    ...r.secondaryLines,
  ];
  return r;
}

/** Round absolute product to nearest second, then re-apply sign. */
export function multiplyTime(
  time: TimeDuration,
  multiplier: number
): TimeCalculationResult {
  if (!Number.isFinite(multiplier)) throw new Error('Invalid multiplier');
  const raw = timeToSeconds(time) * multiplier;
  const total =
    raw === 0 ? 0 : Math.round(Math.abs(raw)) * (raw < 0 ? -1 : 1);
  const r = secondsToTime(total);
  r.secondaryLines = [
    `Multiplier: ${multiplier} (rounded to nearest second)`,
    ...r.secondaryLines,
  ];
  return r;
}

export function divideTime(
  time: TimeDuration,
  divisor: number
): TimeCalculationResult {
  if (!Number.isFinite(divisor) || divisor === 0) {
    throw new Error('Invalid divisor');
  }
  const raw = timeToSeconds(time) / divisor;
  const total =
    raw === 0 ? 0 : Math.round(Math.abs(raw)) * (raw < 0 ? -1 : 1);
  const r = secondsToTime(total);
  r.secondaryLines = [
    `Divisor: ${divisor} (rounded to nearest second)`,
    ...r.secondaryLines,
  ];
  return r;
}

const ISO_D = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/;

function parseDateTimeUtc(
  date: string,
  time: string
): number | null {
  const dm = ISO_D.exec(date.trim());
  const tm = TIME_RE.exec(time.trim());
  if (!dm || !tm) return null;
  const y = Number(dm[1]);
  const mo = Number(dm[2]);
  const d = Number(dm[3]);
  const hh = Number(tm[1]);
  const mm = Number(tm[2]);
  const ss = tm[3] != null ? Number(tm[3]) : 0;
  if (hh > 23 || mm > 59 || ss > 59) return null;
  const dt = new Date(Date.UTC(y, mo - 1, d, hh, mm, ss));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== mo - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt.getTime();
}

export function dateTimeDifference(
  startDate: string,
  startTime: string,
  endDate: string,
  endTime: string
): TimeCalculationResult {
  const t1 = parseDateTimeUtc(startDate, startTime);
  const t2 = parseDateTimeUtc(endDate, endTime);
  if (t1 == null || t2 == null) throw new Error('Invalid date/time');
  const diffSec = Math.trunc((t2 - t1) / 1000);
  const r = secondsToTime(diffSec);
  const abs = Math.abs(diffSec);
  r.secondaryLines = [
    `Start: ${startDate} ${startTime} UTC`,
    `End: ${endDate} ${endTime} UTC`,
    `Total days (abs): ${(abs / SEC_D).toFixed(4)}`,
    `Total hours (abs): ${(abs / SEC_H).toFixed(4)}`,
    `Total minutes (abs): ${(abs / SEC_M).toFixed(4)}`,
    ...r.secondaryLines,
  ];
  return r;
}

/** Minutes from midnight for HH:MM(:SS). */
export function clockToSeconds(time: string): number | null {
  const tm = TIME_RE.exec(time.trim());
  if (!tm) return null;
  const hh = Number(tm[1]);
  const mm = Number(tm[2]);
  const ss = tm[3] != null ? Number(tm[3]) : 0;
  if (hh > 23 || mm > 59 || ss > 59) return null;
  return hh * SEC_H + mm * SEC_M + ss;
}

export function timeToTimeDifference(
  start: string,
  end: string,
  nextDay: boolean
): TimeCalculationResult {
  const a = clockToSeconds(start);
  const b = clockToSeconds(end);
  if (a == null || b == null) throw new Error('Invalid clock time');
  let diff = b - a;
  if (nextDay || diff < 0) {
    if (diff <= 0) diff += SEC_D;
  }
  const r = secondsToTime(diff);
  r.secondaryLines = [
    `Clock start: ${start}`,
    `Clock end: ${end}`,
    nextDay || b < a
      ? 'Overnight / next-day span applied'
      : 'Same calendar day',
    ...r.secondaryLines,
  ];
  return r;
}

export function formatResultSummary(
  result: TimeCalculationResult,
  modeLabel: string,
  pageUrl: string
): string {
  return [
    'Time Calculator — Omega Calculators',
    '',
    `Mode: ${modeLabel}`,
    `Result: ${result.formatted}`,
    `Compact: ${result.formattedCompact}`,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
