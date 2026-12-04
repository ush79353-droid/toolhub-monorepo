import {
  convert12HourTo24Hour,
  convert24HourTo12Hour,
} from '../time-duration/calculation';
import type { AmPm as TdAmPm } from '../time-duration/types';
import type {
  AmPm,
  ClockFormInput,
  ClockFormat,
  ClockTimeInput,
  ElapsedTimeResult,
  TimeInput,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { convert12HourTo24Hour, convert24HourTo12Hour };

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

export function secondsToHms(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const abs = Math.trunc(totalSeconds);
  return {
    hours: Math.floor(abs / SEC_H),
    minutes: Math.floor((abs % SEC_H) / SEC_M),
    seconds: abs % SEC_M,
  };
}

function labelHms(h: number, m: number, s: number): string {
  return `${h} hour${h === 1 ? '' : 's'}, ${m} minute${m === 1 ? '' : 's'}, ${s} second${s === 1 ? '' : 's'}`;
}

function buildSteps(
  startSec: number,
  endSec: number,
  duration: number,
  overnight: boolean,
  hms: { hours: number; minutes: number; seconds: number }
): string[] {
  const steps = [
    `Start time in seconds: ${startSec}.`,
    `End time in seconds: ${endSec}.`,
  ];
  if (overnight) {
    steps.push(
      `End is earlier than start — add one day: ${endSec} − ${startSec} + ${SEC_D} = ${duration} seconds.`
    );
  } else {
    steps.push(
      `Subtract: ${endSec} − ${startSec} = ${duration} seconds.`
    );
  }
  steps.push(
    `Convert: ${duration} s → ${hms.hours} h, ${hms.minutes} min, ${hms.seconds} s.`
  );
  return steps;
}

/**
 * Plain HMS elapsed duration. If end < start and allowOvernight, wrap +86400.
 * Same times → 0.
 */
export function calculateElapsedTime(
  start: TimeInput,
  end: TimeInput,
  allowOvernight: boolean = true
): ElapsedTimeResult {
  const startSec = timeToSeconds(start);
  const endSec = timeToSeconds(end);

  if (startSec === endSec) {
    return {
      isValid: true,
      totalSeconds: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      overnight: false,
      primaryLabel: labelHms(0, 0, 0),
      steps: buildSteps(startSec, endSec, 0, false, {
        hours: 0,
        minutes: 0,
        seconds: 0,
      }),
    };
  }

  let duration = endSec - startSec;
  let overnight = false;
  if (duration < 0) {
    if (!allowOvernight) {
      throw new Error('End time is before start time.');
    }
    duration += SEC_D;
    overnight = true;
  }

  const hms = secondsToHms(duration);
  return {
    isValid: true,
    totalSeconds: duration,
    hours: hms.hours,
    minutes: hms.minutes,
    seconds: hms.seconds,
    overnight,
    primaryLabel: labelHms(hms.hours, hms.minutes, hms.seconds),
    steps: buildSteps(startSec, endSec, duration, overnight, hms),
  };
}

export function clockToSeconds(
  time: ClockTimeInput,
  format: ClockFormat
): number {
  const hours24 =
    format === '12-hour'
      ? convert12HourTo24Hour(time.hours, (time.period ?? 'AM') as TdAmPm)
      : time.hours;
  if (format === '24-hour') {
    if (
      !Number.isInteger(hours24) ||
      hours24 < 0 ||
      hours24 > 23
    ) {
      throw new Error('24-hour hours must be 0–23');
    }
  }
  return timeToSeconds({
    hours: hours24,
    minutes: time.minutes,
    seconds: time.seconds,
  });
}

export function calculateClockTimeDuration(
  start: ClockTimeInput,
  end: ClockTimeInput,
  format: ClockFormat
): ElapsedTimeResult {
  const startSec = clockToSeconds(start, format);
  const endSec = clockToSeconds(end, format);

  if (startSec === endSec) {
    return {
      isValid: true,
      totalSeconds: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      overnight: false,
      primaryLabel: labelHms(0, 0, 0),
      steps: buildSteps(startSec, endSec, 0, false, {
        hours: 0,
        minutes: 0,
        seconds: 0,
      }),
    };
  }

  let duration = endSec - startSec;
  let overnight = false;
  if (duration < 0) {
    duration += SEC_D;
    overnight = true;
  }

  const hms = secondsToHms(duration);
  return {
    isValid: true,
    totalSeconds: duration,
    hours: hms.hours,
    minutes: hms.minutes,
    seconds: hms.seconds,
    overnight,
    primaryLabel: labelHms(hms.hours, hms.minutes, hms.seconds),
    steps: buildSteps(startSec, endSec, duration, overnight, hms),
  };
}

export function formatClockLabel(
  hour: number,
  minute: number,
  second: number,
  format: ClockFormat,
  period?: AmPm
): string {
  const mm = String(minute).padStart(2, '0');
  const ss = String(second).padStart(2, '0');
  if (format === '12-hour') {
    return `${hour}:${mm}:${ss} ${period ?? 'AM'}`;
  }
  return `${String(hour).padStart(2, '0')}:${mm}:${ss}`;
}

/** Convert stored fields when switching 12↔24 while preserving absolute time. */
export function convertInputFormat(
  input: ClockFormInput,
  nextFormat: ClockFormat
): ClockFormInput {
  if (input.format === nextFormat) return input;

  const convertSide = (
    hourRaw: string,
    period: AmPm
  ): { hour: string; period: AmPm } => {
    const h = Number(hourRaw);
    if (!Number.isInteger(h)) return { hour: hourRaw, period };
    try {
      if (nextFormat === '24-hour') {
        if (input.format !== '12-hour') return { hour: hourRaw, period };
        const hh = convert12HourTo24Hour(h, period as TdAmPm);
        return { hour: String(hh), period: 'AM' };
      }
      if (input.format !== '24-hour') return { hour: hourRaw, period };
      if (h < 0 || h > 23) return { hour: hourRaw, period };
      const c = convert24HourTo12Hour(h);
      return { hour: String(c.hours), period: c.period as AmPm };
    } catch {
      return { hour: hourRaw, period };
    }
  };

  const s = convertSide(input.startHour, input.startPeriod);
  const e = convertSide(input.endHour, input.endPeriod);
  return {
    ...input,
    format: nextFormat,
    startHour: s.hour,
    startPeriod: s.period,
    endHour: e.hour,
    endPeriod: e.period,
  };
}

export function formatResultSummary(
  duration: ElapsedTimeResult | null,
  clock: ElapsedTimeResult | null,
  durationLabels: { start: string; end: string },
  clockLabels: { start: string; end: string; format: string },
  pageUrl: string
): string {
  const lines = [
    'Elapsed Time Calculator — Omega Calculators',
    '',
    '— Duration calculator —',
    `Start: ${durationLabels.start}`,
    `End: ${durationLabels.end}`,
    duration
      ? `Duration: ${duration.primaryLabel} (${duration.totalSeconds} s)${duration.overnight ? ' [overnight]' : ''}`
      : 'Duration: —',
    '',
    '— Clock calculator —',
    `Format: ${clockLabels.format}`,
    `Start: ${clockLabels.start}`,
    `End: ${clockLabels.end}`,
    clock
      ? `Clock duration: ${clock.primaryLabel} (${clock.totalSeconds} s)${clock.overnight ? ' [overnight]' : ''}`
      : 'Clock duration: —',
    '',
    MODEL_NOTE,
    DISCLAIMER,
    '',
    pageUrl,
  ];
  return lines.join('\n');
}
