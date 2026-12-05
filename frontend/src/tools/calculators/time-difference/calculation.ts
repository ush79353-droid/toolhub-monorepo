import type {
  AmPm,
  ClockFormat,
  TimeDifferenceResult,
  TimeDuration,
} from './types';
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

export function validateTimeDuration(time: TimeDuration): boolean {
  try {
    timeToSeconds(time);
    return true;
  } catch {
    return false;
  }
}

function joinReadable(parts: {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isNegative: boolean;
}): string {
  const bits: string[] = [];
  if (parts.days > 0) {
    bits.push(`${parts.days} day${parts.days === 1 ? '' : 's'}`);
  }
  bits.push(`${parts.hours} hour${parts.hours === 1 ? '' : 's'}`);
  bits.push(`${parts.minutes} minute${parts.minutes === 1 ? '' : 's'}`);
  bits.push(`${parts.seconds} second${parts.seconds === 1 ? '' : 's'}`);
  const body =
    bits.length === 1
      ? bits[0]!
      : `${bits.slice(0, -1).join(', ')} and ${bits[bits.length - 1]!}`;
  return parts.isNegative ? `−${body}` : body;
}

export function formatTimeDifference(totalSeconds: number): string {
  return secondsToResult(totalSeconds).formatted;
}

export function secondsToResult(totalSeconds: number): TimeDifferenceResult {
  if (!Number.isFinite(totalSeconds)) {
    throw new Error('Invalid seconds');
  }
  const isNegative = totalSeconds < 0;
  const absSeconds = Math.abs(Math.trunc(totalSeconds));
  const days = Math.floor(absSeconds / SEC_D);
  const rem = absSeconds % SEC_D;
  const hoursInDay = Math.floor(rem / SEC_H);
  const minutes = Math.floor((rem % SEC_H) / SEC_M);
  const seconds = rem % SEC_M;
  const totalHours = Math.floor(absSeconds / SEC_H);
  // Duration-style primary hours: prefer total hours when < 1 day for compact HMS match
  const hours = days > 0 ? hoursInDay : totalHours;
  const formatted =
    (isNegative ? '−' : '') +
    (days > 0 ? `${days} day${days === 1 ? '' : 's'} ` : '') +
    `${String(hours).padStart(2, '0')} hrs ${String(minutes).padStart(2, '0')} min ${String(seconds).padStart(2, '0')} sec`;
  const formattedCompact = `${isNegative ? '−' : ''}${days > 0 ? `${days}d ` : ''}${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const readable = joinReadable({
    days,
    hours,
    minutes,
    seconds,
    isNegative,
  });

  return {
    totalSeconds: Math.trunc(totalSeconds),
    absSeconds,
    days,
    hours,
    totalHours,
    minutes,
    seconds,
    isNegative,
    formatted,
    formattedCompact,
    readable,
    primaryLabel: formatted,
    secondaryLines: [
      readable,
      `Signed seconds: ${Math.trunc(totalSeconds).toLocaleString('en-US')}`,
      `Absolute: ${absSeconds.toLocaleString('en-US')} s`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Absolute difference |T1 − T2|. */
export function calculateTimeDifference(
  time1: TimeDuration,
  time2: TimeDuration
): TimeDifferenceResult {
  const d = Math.abs(timeToSeconds(time1) - timeToSeconds(time2));
  const r = secondsToResult(d);
  r.secondaryLines = [
    'Mode: absolute duration difference',
    ...r.secondaryLines,
  ];
  return r;
}

/** Signed T1 − T2 (inputs never swapped). */
export function calculateSignedTimeDifference(
  time1: TimeDuration,
  time2: TimeDuration
): TimeDifferenceResult {
  const r = secondsToResult(timeToSeconds(time1) - timeToSeconds(time2));
  r.secondaryLines = [
    r.isNegative
      ? 'Signed: Time 2 is longer (inputs not swapped)'
      : 'Signed: Time 1 ≥ Time 2',
    ...r.secondaryLines,
  ];
  return r;
}

const TIME_RE = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/;
const ISO_D = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Convert clock string (+ optional 12h period) to seconds from midnight. */
export function clockToSeconds(
  time: string,
  format: ClockFormat = '24h',
  period: AmPm = 'AM'
): number | null {
  const tm = TIME_RE.exec(time.trim());
  if (!tm) return null;
  let hh = Number(tm[1]);
  const mm = Number(tm[2]);
  const ss = tm[3] != null ? Number(tm[3]) : 0;
  if (mm > 59 || ss > 59) return null;

  if (format === '12h') {
    if (hh < 1 || hh > 12) return null;
    if (hh === 12) hh = period === 'AM' ? 0 : 12;
    else if (period === 'PM') hh += 12;
  } else if (hh > 23) {
    return null;
  }

  return hh * SEC_H + mm * SEC_M + ss;
}

export function calculateClockTimeDifference(
  start: string,
  end: string,
  options?: {
    nextDay?: boolean;
    format?: ClockFormat;
    startPeriod?: AmPm;
    endPeriod?: AmPm;
  }
): TimeDifferenceResult {
  const format = options?.format ?? '24h';
  const a = clockToSeconds(start, format, options?.startPeriod ?? 'AM');
  const b = clockToSeconds(end, format, options?.endPeriod ?? 'AM');
  if (a == null || b == null) throw new Error('Invalid clock time');
  let diff = b - a;
  const forceNext = Boolean(options?.nextDay);
  if (forceNext || diff < 0) {
    if (diff <= 0) diff += SEC_D;
  }
  const r = secondsToResult(diff);
  r.secondaryLines = [
    `Clock start: ${start}${format === '12h' ? ` ${options?.startPeriod ?? 'AM'}` : ''}`,
    `Clock end: ${end}${format === '12h' ? ` ${options?.endPeriod ?? 'AM'}` : ''}`,
    forceNext || b < a
      ? 'Overnight / next-day span applied'
      : 'Same calendar day',
    ...r.secondaryLines,
  ];
  return r;
}

function parseDateTimeUtc(date: string, time: string): number | null {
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

export function calculateDateTimeDifference(input: {
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
}): TimeDifferenceResult {
  const t1 = parseDateTimeUtc(input.startDate, input.startTime);
  const t2 = parseDateTimeUtc(input.endDate, input.endTime);
  if (t1 == null || t2 == null) throw new Error('Invalid date/time');
  const diffSec = Math.trunc((t2 - t1) / 1000);
  const r = secondsToResult(diffSec);
  const abs = Math.abs(diffSec);
  r.secondaryLines = [
    `Start: ${input.startDate} ${input.startTime} UTC`,
    `End: ${input.endDate} ${input.endTime} UTC`,
    `Total days (abs): ${(abs / SEC_D).toFixed(4)}`,
    `Total hours (abs): ${(abs / SEC_H).toFixed(4)}`,
    `Total minutes (abs): ${(abs / SEC_M).toFixed(4)}`,
    `Remaining HMS: ${r.days > 0 ? `${r.days}d ` : ''}${r.hours}h ${r.minutes}m ${r.seconds}s`,
    ...r.secondaryLines,
  ];
  return r;
}

export function formatResultSummary(
  result: TimeDifferenceResult,
  modeLabel: string,
  pageUrl: string
): string {
  return [
    'Time Difference Calculator — Omega Calculators',
    '',
    `Mode: ${modeLabel}`,
    `Result: ${result.formatted}`,
    `Readable: ${result.readable}`,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
