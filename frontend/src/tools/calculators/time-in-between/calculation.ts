/**
 * Time in Between — elapsed HMS (no overnight wrap) + clock duration (overnight wrap).
 * Reuses 12↔24 helpers from time-duration.
 */

import {
  convert12HourTo24Hour,
  convert24HourTo12Hour,
} from '../time-duration/calculation';
import type { AmPm as TdAmPm } from '../time-duration/types';
import type {
  AmPm,
  ClockFormInput,
  ClockFormat,
  ClockResult,
  DurationFormInput,
  DurationParts,
  DurationResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { convert12HourTo24Hour, convert24HourTo12Hour };

const SEC_H = 3600;
const SEC_M = 60;
const SEC_D = 86400;

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function timeToSeconds(parts: DurationParts): number {
  const { hours, minutes, seconds } = parts;
  if (![hours, minutes, seconds].every((n) => Number.isFinite(n))) {
    throw new Error('Enter valid numbers for hours, minutes, and seconds.');
  }
  if (hours < 0 || minutes < 0 || seconds < 0) {
    throw new Error('Time values cannot be negative.');
  }
  if (
    hours !== Math.trunc(hours) ||
    minutes !== Math.trunc(minutes) ||
    seconds !== Math.trunc(seconds)
  ) {
    throw new Error('Use whole numbers for hours, minutes, and seconds.');
  }
  if (minutes > 59 || seconds > 59) {
    throw new Error('Minutes and seconds must be between 0 and 59.');
  }
  return hours * SEC_H + minutes * SEC_M + seconds;
}

export function convertSecondsToDuration(totalSeconds: number): DurationParts {
  const abs = Math.trunc(Math.abs(totalSeconds));
  return {
    hours: Math.floor(abs / SEC_H),
    minutes: Math.floor((abs % SEC_H) / SEC_M),
    seconds: abs % SEC_M,
  };
}

export function formatDuration(parts: DurationParts): string {
  const { hours, minutes, seconds } = parts;
  return `${hours} hour${hours === 1 ? '' : 's'}, ${minutes} minute${minutes === 1 ? '' : 's'}, ${seconds} second${seconds === 1 ? '' : 's'}`;
}

export function formatHms(parts: DurationParts): string {
  return `${pad2(parts.hours)}:${pad2(parts.minutes)}:${pad2(parts.seconds)}`;
}

/** Elapsed duration: End − Start. Hours may exceed 24. No overnight wrap. */
export function calculateElapsedDuration(
  start: DurationParts,
  end: DurationParts,
): DurationResult {
  const startSec = timeToSeconds(start);
  const endSec = timeToSeconds(end);
  if (endSec < startSec) {
    throw new Error(
      'End time must be greater than or equal to start time for elapsed duration.',
    );
  }
  const totalSeconds = endSec - startSec;
  const parts = convertSecondsToDuration(totalSeconds);
  const primaryLabel = formatDuration(parts);
  const formatted = formatHms(parts);
  return {
    totalSeconds,
    ...parts,
    primaryLabel,
    formatted,
    copyText: `The elapsed time is ${primaryLabel}.`,
    summaryText: [
      'Elapsed Time Duration — Time in Between Calculator',
      `Start: ${formatHms(start)}`,
      `End: ${formatHms(end)}`,
      `Duration: ${primaryLabel} (${formatted})`,
      '',
      MODEL_NOTE,
      DISCLAIMER,
    ].join('\n'),
  };
}

export function convertClockTimeToSeconds(
  hours: number,
  minutes: number,
  seconds: number,
  format: ClockFormat,
  period: AmPm = 'AM',
): number {
  const hours24 =
    format === '12-hour'
      ? convert12HourTo24Hour(hours, period as TdAmPm)
      : hours;
  if (format === '24-hour') {
    if (!Number.isInteger(hours24) || hours24 < 0 || hours24 > 23) {
      throw new Error('24-hour hours must be 0–23.');
    }
  }
  return timeToSeconds({ hours: hours24, minutes, seconds });
}

/** Clock duration with overnight wrap when end < start. */
export function calculateClockDuration(
  start: DurationParts & { period?: AmPm },
  end: DurationParts & { period?: AmPm },
  format: ClockFormat,
): ClockResult {
  const startSec = convertClockTimeToSeconds(
    start.hours,
    start.minutes,
    start.seconds,
    format,
    start.period ?? 'AM',
  );
  const endSec = convertClockTimeToSeconds(
    end.hours,
    end.minutes,
    end.seconds,
    format,
    end.period ?? 'AM',
  );

  let totalSeconds = endSec - startSec;
  let overnight = false;
  if (totalSeconds < 0) {
    totalSeconds += SEC_D;
    overnight = true;
  } else if (totalSeconds === 0) {
    overnight = false;
  }

  const parts = convertSecondsToDuration(totalSeconds);
  const primaryLabel = formatDuration(parts);
  const formatted = formatHms(parts);
  return {
    totalSeconds,
    ...parts,
    overnight,
    primaryLabel,
    formatted,
    copyText: `The elapsed time is ${primaryLabel}.`,
    summaryText: [
      'Clock Time Duration — Time in Between Calculator',
      `Format: ${format}`,
      `Duration: ${primaryLabel} (${formatted})`,
      overnight ? 'Overnight / next-day wrap applied' : 'Same calendar day',
      '',
      MODEL_NOTE,
      DISCLAIMER,
    ].join('\n'),
  };
}

export function convertInputFormat(
  input: ClockFormInput,
  nextFormat: ClockFormat,
): ClockFormInput {
  if (input.format === nextFormat) return input;

  const convertSide = (
    hourRaw: string,
    period: AmPm,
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

export function parseNonNegInt(raw: string, label: string): number {
  const t = raw.trim();
  if (t === '') throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0) {
    throw new Error(`${label} must be a whole number ≥ 0.`);
  }
  return n;
}

export function durationPartsFromForm(input: DurationFormInput): {
  start: DurationParts;
  end: DurationParts;
} {
  return {
    start: {
      hours: parseNonNegInt(input.startHours, 'start hours'),
      minutes: parseNonNegInt(input.startMinutes, 'start minutes'),
      seconds: parseNonNegInt(input.startSeconds, 'start seconds'),
    },
    end: {
      hours: parseNonNegInt(input.endHours, 'end hours'),
      minutes: parseNonNegInt(input.endMinutes, 'end minutes'),
      seconds: parseNonNegInt(input.endSeconds, 'end seconds'),
    },
  };
}

export function clockPartsFromForm(input: ClockFormInput): {
  start: DurationParts & { period: AmPm };
  end: DurationParts & { period: AmPm };
} {
  const startHour = parseNonNegInt(input.startHour, 'start hour');
  const endHour = parseNonNegInt(input.endHour, 'end hour');
  if (input.format === '12-hour') {
    if (startHour < 1 || startHour > 12) {
      throw new Error('12-hour start hour must be 1–12.');
    }
    if (endHour < 1 || endHour > 12) {
      throw new Error('12-hour end hour must be 1–12.');
    }
  } else {
    if (startHour > 23) throw new Error('24-hour start hour must be 0–23.');
    if (endHour > 23) throw new Error('24-hour end hour must be 0–23.');
  }
  return {
    start: {
      hours: startHour,
      minutes: parseNonNegInt(input.startMinute, 'start minutes'),
      seconds: parseNonNegInt(input.startSecond, 'start seconds'),
      period: input.startPeriod,
    },
    end: {
      hours: endHour,
      minutes: parseNonNegInt(input.endMinute, 'end minutes'),
      seconds: parseNonNegInt(input.endSecond, 'end seconds'),
      period: input.endPeriod,
    },
  };
}
