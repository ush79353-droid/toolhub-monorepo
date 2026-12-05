import {
  calculateClockDuration as tdCalculateClockDuration,
  convert12HourTo24Hour,
  convert24HourTo12Hour,
} from '../time-duration/calculation';
import type { AmPm as TdAmPm, ClockFormat as TdFormat } from '../time-duration/types';
import type {
  AmPm,
  ClockDurationInput,
  ClockDurationResult,
  ClockFormat,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { convert12HourTo24Hour, convert24HourTo12Hour };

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

export function calculateClockDurationResult(
  format: ClockFormat,
  start: {
    hours: number;
    minutes: number;
    seconds: number;
    period: AmPm;
  },
  end: {
    hours: number;
    minutes: number;
    seconds: number;
    period: AmPm;
  }
): ClockDurationResult {
  const tdFormat = format as TdFormat;
  const r = tdCalculateClockDuration(
    {
      hours: start.hours,
      minutes: start.minutes,
      seconds: start.seconds,
      period: start.period as TdAmPm,
    },
    {
      hours: end.hours,
      minutes: end.minutes,
      seconds: end.seconds,
      period: end.period as TdAmPm,
    },
    tdFormat
  );

  const startSec =
    (format === '12-hour'
      ? convert12HourTo24Hour(start.hours, start.period as TdAmPm)
      : start.hours) *
      3600 +
    start.minutes * 60 +
    start.seconds;
  const endSec =
    (format === '12-hour'
      ? convert12HourTo24Hour(end.hours, end.period as TdAmPm)
      : end.hours) *
      3600 +
    end.minutes * 60 +
    end.seconds;
  const overnight = endSec <= startSec && !(endSec === startSec);

  // Identical → 0 (calculateClockDuration wraps ≤0 to +86400; override same-time).
  const same = startSec === endSec;
  const totalSeconds = same ? 0 : r.totalSeconds;
  const hours = same ? 0 : Math.floor(totalSeconds / 3600);
  const minutes = same ? 0 : Math.floor((totalSeconds % 3600) / 60);
  const seconds = same ? 0 : totalSeconds % 60;

  const primaryLabel = `${hours} hour${hours === 1 ? '' : 's'}, ${minutes} minute${minutes === 1 ? '' : 's'}, ${seconds} second${seconds === 1 ? '' : 's'}`;

  return {
    totalSeconds,
    hours,
    minutes,
    seconds,
    primaryLabel,
    startLabel: formatClockLabel(
      start.hours,
      start.minutes,
      start.seconds,
      format,
      start.period
    ),
    endLabel: formatClockLabel(
      end.hours,
      end.minutes,
      end.seconds,
      format,
      end.period
    ),
    formatLabel: format,
    overnight: same ? false : overnight || endSec < startSec,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Convert stored fields when switching 12↔24 while preserving absolute time. */
export function convertInputFormat(
  input: ClockDurationInput,
  nextFormat: ClockFormat
): ClockDurationInput {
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
      // to 12-hour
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
  result: ClockDurationResult,
  pageUrl: string
): string {
  return [
    'Clock Duration Calculator — Omega Calculators',
    '',
    `Format: ${result.formatLabel}`,
    `Start: ${result.startLabel}`,
    `End: ${result.endLabel}`,
    `Clock duration: ${result.primaryLabel}`,
    result.overnight ? 'Overnight / next-day wrap applied' : 'Same calendar day',
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
