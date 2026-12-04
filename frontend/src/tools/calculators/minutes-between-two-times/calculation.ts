/**
 * Minutes-between engine — wraps clock-duration; primary = total minutes.
 */

import {
  calculateClockDurationResult,
  convertInputFormat as cdConvertInputFormat,
  formatClockLabel,
} from '../clock-duration/calculation';
import type {
  AmPm,
  ClockFormat,
  DurationUnit,
  MinutesBetweenTwoTimesInput,
  MinutesBetweenTwoTimesResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { formatClockLabel };

function trimNum(n: number, digits: number): string {
  const s = n.toFixed(digits);
  return s.replace(/\.?0+$/, '') || '0';
}

export function formatPrimary(
  totalSeconds: number,
  unit: DurationUnit
): { value: number; label: string } {
  if (unit === 'seconds') {
    return {
      value: totalSeconds,
      label: `${totalSeconds.toLocaleString('en-US')} seconds`,
    };
  }
  if (unit === 'hours') {
    const hours = totalSeconds / 3600;
    return {
      value: hours,
      label: `${trimNum(hours, 6)} hours`,
    };
  }
  const minutes = totalSeconds / 60;
  return {
    value: minutes,
    label: `${trimNum(minutes, 6)} minutes`,
  };
}

export function calculateMinutesBetweenTwoTimes(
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
  },
  durationUnit: DurationUnit
): MinutesBetweenTwoTimesResult {
  const r = calculateClockDurationResult(format, start, end);
  const primary = formatPrimary(r.totalSeconds, durationUnit);
  return {
    totalSeconds: r.totalSeconds,
    totalMinutes: r.totalSeconds / 60,
    totalHours: r.totalSeconds / 3600,
    hours: r.hours,
    minutes: r.minutes,
    seconds: r.seconds,
    primaryValue: primary.value,
    primaryLabel: primary.label,
    startLabel: r.startLabel,
    endLabel: r.endLabel,
    overnight: r.overnight,
    durationUnit,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function convertInputFormat(
  input: MinutesBetweenTwoTimesInput,
  nextFormat: ClockFormat
): MinutesBetweenTwoTimesInput {
  return {
    ...cdConvertInputFormat(input, nextFormat),
    durationUnit: input.durationUnit,
  };
}

export function formatResultSummary(
  result: MinutesBetweenTwoTimesResult,
  pageUrl: string
): string {
  return [
    'Minutes Between Two Times Calculator — Omega Calculators',
    '',
    `Start time: ${result.startLabel}`,
    `End time: ${result.endLabel}`,
    `Duration: ${result.primaryLabel}`,
    `Breakdown: ${result.hours} hrs ${result.minutes} min ${result.seconds} sec`,
    `Total minutes: ${trimNum(result.totalMinutes, 6)}`,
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
