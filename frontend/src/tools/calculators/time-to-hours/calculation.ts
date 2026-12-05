/**
 * Pure time→decimal-hours engine.
 */

import type {
  TimeConversionStep,
  TimeParts,
  TimeToHoursResult,
} from './types';
import { DISCLAIMER, DISPLAY_PRECISION, MODEL_NOTE } from './types';

const SEC_H = 3600;
const SEC_M = 60;

export function convertMinutesToHours(minutes: number): number {
  return minutes / 60;
}

export function convertSecondsToHours(seconds: number): number {
  return seconds / 3600;
}

export function calculateTimeInSeconds(time: TimeParts): number {
  return time.hours * SEC_H + time.minutes * SEC_M + time.seconds;
}

export function calculateTimeInMinutes(time: TimeParts): number {
  return calculateTimeInSeconds(time) / SEC_M;
}

export function calculateDecimalHours(time: TimeParts): number {
  return (
    time.hours +
    convertMinutesToHours(time.minutes) +
    convertSecondsToHours(time.seconds)
  );
}

export function convertTimeToHours(time: TimeParts): number {
  return calculateDecimalHours(time);
}

export function formatDecimalHours(
  value: number,
  precision: number = DISPLAY_PRECISION
): string {
  if (!Number.isFinite(value)) return '—';
  if (Number.isInteger(value)) return String(value);
  const fixed = value.toFixed(precision);
  return fixed.replace(/\.?0+$/, '') || '0';
}

/** Extra digits for step explanations (not the primary display). */
function formatStepValue(value: number): string {
  if (!Number.isFinite(value)) return '—';
  if (Number.isInteger(value)) return String(value);
  const fixed = value.toFixed(6);
  return fixed.replace(/\.?0+$/, '') || '0';
}

export function getTimeConversionBreakdown(
  time: TimeParts
): TimeConversionStep[] {
  const mH = convertMinutesToHours(time.minutes);
  const sH = convertSecondsToHours(time.seconds);
  const total = calculateDecimalHours(time);
  return [
    {
      description: 'Convert minutes into hours',
      calculation: `${time.minutes}/60`,
      result: formatStepValue(mH),
    },
    {
      description: 'Convert seconds into hours',
      calculation: `${time.seconds}/3600`,
      result: formatStepValue(sH),
    },
    {
      description: 'Add the hours',
      calculation: `${time.hours}+${formatStepValue(mH)}+${formatStepValue(sH)}`,
      result: formatStepValue(total),
    },
  ];
}

export function validateTimeInput(time: TimeParts): boolean {
  if (![time.hours, time.minutes, time.seconds].every(Number.isFinite)) {
    return false;
  }
  if (time.hours < 0 || time.minutes < 0 || time.seconds < 0) return false;
  if (
    !Number.isInteger(time.hours) ||
    !Number.isInteger(time.minutes) ||
    !Number.isInteger(time.seconds)
  ) {
    return false;
  }
  if (time.minutes > 59 || time.seconds > 59) return false;
  return true;
}

export function calculateTimeToHours(time: TimeParts): TimeToHoursResult {
  if (!validateTimeInput(time)) {
    throw new Error('Invalid time input');
  }
  const totalSeconds = calculateTimeInSeconds(time);
  const totalMinutes = calculateTimeInMinutes(time);
  const minutesAsHours = convertMinutesToHours(time.minutes);
  const secondsAsHours = convertSecondsToHours(time.seconds);
  const decimalHours = calculateDecimalHours(time);
  const formattedHours = formatDecimalHours(decimalHours);
  const steps = getTimeConversionBreakdown(time);

  return {
    totalSeconds,
    totalMinutes,
    decimalHours,
    formattedHours,
    minutesAsHours,
    secondsAsHours,
    steps,
    primaryLabel: `${formattedHours} hrs`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  input: { hours: string; minutes: string; seconds: string },
  result: TimeToHoursResult,
  pageUrl: string
): string {
  return [
    'Time to Hours Calculator — Omega Calculators',
    '',
    `Clock time: ${input.hours} hours, ${input.minutes} minutes, ${input.seconds} seconds.`,
    `Decimal time: ${result.formattedHours} hours.`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
