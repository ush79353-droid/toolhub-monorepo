import type { TimeDifferenceResult, TimeInput } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const SEC_PER_HOUR = 3600;
const SEC_PER_MIN = 60;

export function timeToSeconds(time: TimeInput): number {
  const { hours, minutes, seconds } = time;
  if (![hours, minutes, seconds].every((n) => Number.isFinite(n))) {
    throw new Error('Non-finite time component');
  }
  if (hours < 0 || minutes < 0 || seconds < 0) {
    throw new Error('Negative time component');
  }
  if (!Number.isInteger(hours) || !Number.isInteger(minutes) || !Number.isInteger(seconds)) {
    // Allow whole numbers that arrived as floats like 1.0
    if (
      hours !== Math.trunc(hours) ||
      minutes !== Math.trunc(minutes) ||
      seconds !== Math.trunc(seconds)
    ) {
      throw new Error('Non-integer time component');
    }
  }
  return hours * SEC_PER_HOUR + minutes * SEC_PER_MIN + seconds;
}

export function secondsToTime(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
  isNegative: boolean;
  absSeconds: number;
} {
  if (!Number.isFinite(totalSeconds)) {
    throw new Error('Invalid total seconds');
  }
  const isNegative = totalSeconds < 0;
  const absSeconds = Math.abs(Math.trunc(totalSeconds));
  const hours = Math.floor(absSeconds / SEC_PER_HOUR);
  const minutes = Math.floor((absSeconds % SEC_PER_HOUR) / SEC_PER_MIN);
  const seconds = absSeconds % SEC_PER_MIN;
  return { hours, minutes, seconds, isNegative, absSeconds };
}

export function formatTimeDifference(parts: {
  hours: number;
  minutes: number;
  seconds: number;
  isNegative: boolean;
}): string {
  const sign = parts.isNegative ? '−' : '';
  return `${sign}${parts.hours} hrs ${parts.minutes} min ${parts.seconds} sec`;
}

export function formatTimeCompact(parts: {
  hours: number;
  minutes: number;
  seconds: number;
  isNegative?: boolean;
}): string {
  const sign = parts.isNegative ? '−' : '';
  const hh = String(parts.hours);
  const mm = String(parts.minutes).padStart(2, '0');
  const ss = String(parts.seconds).padStart(2, '0');
  return `${sign}${hh}:${mm}:${ss}`;
}

export function formatDurationLabel(time: TimeInput): string {
  return formatTimeCompact({
    hours: time.hours,
    minutes: time.minutes,
    seconds: time.seconds,
  });
}

export function subtractTime(
  time1: TimeInput,
  time2: TimeInput
): TimeDifferenceResult {
  const t1 = timeToSeconds(time1);
  const t2 = timeToSeconds(time2);
  const totalSeconds = t1 - t2;
  const parts = secondsToTime(totalSeconds);
  const formatted = formatTimeDifference(parts);
  const formattedCompact = formatTimeCompact(parts);

  return {
    totalSeconds,
    absSeconds: parts.absSeconds,
    hours: parts.hours,
    minutes: parts.minutes,
    seconds: parts.seconds,
    isNegative: parts.isNegative,
    formatted,
    formattedCompact,
    totalMinutesAbs: parts.absSeconds / SEC_PER_MIN,
    totalHoursAbs: parts.absSeconds / SEC_PER_HOUR,
    time1Label: formatDurationLabel(time1),
    time2Label: formatDurationLabel(time2),
    primaryLabel: formatted,
    secondaryLines: [
      `Time 1: ${formatDurationLabel(time1)} (${t1.toLocaleString('en-US')} s)`,
      `Time 2: ${formatDurationLabel(time2)} (${t2.toLocaleString('en-US')} s)`,
      `Difference: ${formattedCompact}`,
      `Absolute seconds: ${parts.absSeconds.toLocaleString('en-US')}`,
      parts.isNegative
        ? 'Sign: negative (Time 2 is longer than Time 1)'
        : totalSeconds === 0
          ? 'Sign: zero difference'
          : 'Sign: positive (Time 1 is longer than Time 2)',
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function validateTimeInput(time: TimeInput): boolean {
  return (
    Number.isFinite(time.hours) &&
    Number.isFinite(time.minutes) &&
    Number.isFinite(time.seconds) &&
    time.hours >= 0 &&
    time.minutes >= 0 &&
    time.minutes <= 59 &&
    time.seconds >= 0 &&
    time.seconds <= 59 &&
    Number.isInteger(time.hours) &&
    Number.isInteger(time.minutes) &&
    Number.isInteger(time.seconds)
  );
}

export function formatResultSummary(
  result: TimeDifferenceResult,
  pageUrl: string
): string {
  return [
    'Subtract Time Calculator — Omega Calculators',
    '',
    `Time 1: ${result.time1Label}`,
    `Time 2: ${result.time2Label}`,
    `Difference: ${result.formatted}`,
    `Compact: ${result.formattedCompact}`,
    `Signed seconds: ${result.totalSeconds}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
