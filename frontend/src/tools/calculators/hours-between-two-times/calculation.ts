/**
 * Hours-between engine — wraps clock-duration result; identical times → 0.
 */

import {
  calculateClockDurationResult,
  convertInputFormat as cdConvertInputFormat,
  formatClockLabel,
} from '../clock-duration/calculation';
import type {
  AmPm,
  ClockFormat,
  HoursBetweenTwoTimesInput,
  HoursBetweenTwoTimesResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { formatClockLabel };

export function formatDurationLabel(
  hours: number,
  minutes: number,
  seconds: number
): string {
  return `${hours} hrs ${minutes} min ${seconds} sec`;
}

export function calculateHoursBetweenTwoTimes(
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
): HoursBetweenTwoTimesResult {
  const r = calculateClockDurationResult(format, start, end);
  return {
    totalSeconds: r.totalSeconds,
    hours: r.hours,
    minutes: r.minutes,
    seconds: r.seconds,
    durationLabel: formatDurationLabel(r.hours, r.minutes, r.seconds),
    startLabel: r.startLabel,
    endLabel: r.endLabel,
    overnight: r.overnight,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function convertInputFormat(
  input: HoursBetweenTwoTimesInput,
  nextFormat: ClockFormat
): HoursBetweenTwoTimesInput {
  return cdConvertInputFormat(input, nextFormat);
}

export function formatResultSummary(
  result: HoursBetweenTwoTimesResult,
  pageUrl: string
): string {
  return [
    'Hours Between Two Times Calculator — Omega Calculators',
    '',
    `Start time: ${result.startLabel}`,
    `End time: ${result.endLabel}`,
    `Duration: ${result.durationLabel}`,
    result.overnight
      ? 'Overnight / next-day wrap applied'
      : 'Same calendar day (or zero duration)',
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
