import type {
  AmPm,
  ClockFormat,
  ClockInput,
  DurationOptions,
  DurationResult,
  TimeInput,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const SEC_H = 3600;
const SEC_M = 60;
const SEC_D = 86400;

export function timeToSeconds(time: TimeInput): number {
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

export function validateTimeInput(time: TimeInput): boolean {
  try {
    timeToSeconds(time);
    return true;
  } catch {
    return false;
  }
}

export function convert12HourTo24Hour(hours: number, period: AmPm): number {
  if (!Number.isInteger(hours) || hours < 1 || hours > 12) {
    throw new Error('12-hour hours must be 1–12');
  }
  if (hours === 12) return period === 'AM' ? 0 : 12;
  return period === 'PM' ? hours + 12 : hours;
}

export function convert24HourTo12Hour(hours: number): {
  hours: number;
  period: AmPm;
} {
  if (!Number.isInteger(hours) || hours < 0 || hours > 23) {
    throw new Error('24-hour hours must be 0–23');
  }
  if (hours === 0) return { hours: 12, period: 'AM' };
  if (hours === 12) return { hours: 12, period: 'PM' };
  if (hours < 12) return { hours, period: 'AM' };
  return { hours: hours - 12, period: 'PM' };
}

function joinReadable(parts: {
  hours: number;
  minutes: number;
  seconds: number;
  days: number;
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

export function formatDuration(totalSeconds: number): string {
  return secondsToResult(totalSeconds).formatted;
}

export function secondsToResult(totalSeconds: number): DurationResult {
  if (!Number.isFinite(totalSeconds)) throw new Error('Invalid seconds');
  const isNegative = totalSeconds < 0;
  const absSeconds = Math.abs(Math.trunc(totalSeconds));
  const days = Math.floor(absSeconds / SEC_D);
  const rem = absSeconds % SEC_D;
  const hoursInDay = Math.floor(rem / SEC_H);
  const minutes = Math.floor((rem % SEC_H) / SEC_M);
  const seconds = rem % SEC_M;
  const totalHours = Math.floor(absSeconds / SEC_H);
  const hours = days > 0 ? hoursInDay : totalHours;
  const formatted =
    (isNegative ? '−' : '') +
    (days > 0 ? `${days} day${days === 1 ? '' : 's'} ` : '') +
    `${String(hours).padStart(2, '0')} hrs ${String(minutes).padStart(2, '0')} min ${String(seconds).padStart(2, '0')} sec`;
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
    hours,
    minutes,
    seconds,
    days,
    isNegative,
    formatted,
    readable,
    primaryLabel: formatted,
    secondaryLines: [
      readable,
      `Signed seconds: ${Math.trunc(totalSeconds).toLocaleString('en-US')}`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateElapsedDuration(
  start: TimeInput,
  end: TimeInput,
  options?: DurationOptions
): DurationResult {
  const ts = timeToSeconds(start);
  const te = timeToSeconds(end);
  let diff = te - ts;
  const nextDay = Boolean(options?.nextDay);
  const allowNegative = Boolean(options?.allowNegative);

  if (allowNegative && !nextDay) {
    // Keep signed Te−Ts; never silently abs or wrap.
  } else if (nextDay || diff < 0) {
    if (diff <= 0) diff += SEC_D;
  }

  const r = secondsToResult(diff);
  r.secondaryLines = [
    allowNegative && !nextDay && r.isNegative
      ? 'Signed elapsed: end before start (no overnight wrap)'
      : nextDay || (!allowNegative && te < ts)
        ? 'Overnight / next-day elapsed applied'
        : 'Same-day elapsed duration',
    ...r.secondaryLines,
  ];
  return r;
}

function clockToSecondsFromMidnight(
  clock: ClockInput,
  format: ClockFormat
): number {
  const { minutes, seconds } = clock;
  if (minutes < 0 || minutes > 59 || seconds < 0 || seconds > 59) {
    throw new Error('Minutes/seconds out of range');
  }
  if (
    minutes !== Math.trunc(minutes) ||
    seconds !== Math.trunc(seconds) ||
    clock.hours !== Math.trunc(clock.hours)
  ) {
    throw new Error('Non-integer component');
  }

  let hh: number;
  if (format === '12-hour') {
    if (clock.period !== 'AM' && clock.period !== 'PM') {
      throw new Error('AM/PM required');
    }
    hh = convert12HourTo24Hour(clock.hours, clock.period);
  } else {
    if (clock.hours < 0 || clock.hours > 23) {
      throw new Error('24-hour hours must be 0–23');
    }
    hh = clock.hours;
  }
  return hh * SEC_H + minutes * SEC_M + seconds;
}

export function calculateClockDuration(
  start: ClockInput,
  end: ClockInput,
  format: ClockFormat,
  options?: DurationOptions
): DurationResult {
  const a = clockToSecondsFromMidnight(start, format);
  const b = clockToSecondsFromMidnight(end, format);
  let diff = b - a;
  const forceNext = Boolean(options?.nextDay);

  if (forceNext || diff < 0) {
    if (diff <= 0) diff += SEC_D;
  }

  const r = secondsToResult(diff);
  r.secondaryLines = [
    `Format: ${format}`,
    forceNext || b < a
      ? 'Overnight / next-day clock span'
      : 'Same calendar day',
    ...r.secondaryLines,
  ];
  return r;
}

export function formatResultSummary(
  elapsed: DurationResult | null,
  clock: DurationResult | null,
  pageUrl: string
): string {
  return [
    'Time Duration Calculator — Omega Calculators',
    '',
    elapsed
      ? `Elapsed: ${elapsed.formatted} (${elapsed.readable})`
      : 'Elapsed: (incomplete)',
    clock
      ? `Clock: ${clock.formatted} (${clock.readable})`
      : 'Clock: (incomplete)',
    '',
    MODEL_NOTE,
    DISCLAIMER,
    '',
    pageUrl,
  ].join('\n');
}
