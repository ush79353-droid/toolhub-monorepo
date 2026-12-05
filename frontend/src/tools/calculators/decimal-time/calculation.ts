import type { DecimalTimeInput, DecimalTimeResult } from './types';
import { DISCLAIMER, DISPLAY_PRECISION, MODEL_NOTE } from './types';

const SEC_H = 3600;
const SEC_M = 60;

export function normalizeTimeInput(time: DecimalTimeInput): DecimalTimeInput {
  return {
    hours: Math.trunc(time.hours),
    minutes: Math.trunc(time.minutes),
    seconds: Math.trunc(time.seconds),
  };
}

export function validateTimeInput(time: DecimalTimeInput): boolean {
  try {
    assertValidTime(time);
    return true;
  } catch {
    return false;
  }
}

function assertValidTime(time: DecimalTimeInput): void {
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
}

/** Total integer seconds — source of truth. */
export function calculateTotalSeconds(time: DecimalTimeInput): number {
  assertValidTime(time);
  const t = normalizeTimeInput(time);
  return t.hours * SEC_H + t.minutes * SEC_M + t.seconds;
}

export function formatDecimalValue(
  value: number,
  precision: number = DISPLAY_PRECISION
): string {
  if (!Number.isFinite(value)) return '—';
  if (Number.isInteger(value)) return String(value);
  const fixed = value.toFixed(precision);
  return fixed.replace(/\.?0+$/, '') || '0';
}

/** Round for display (half-up via toFixed). */
export function roundDisplay(
  value: number,
  precision: number = DISPLAY_PRECISION
): number {
  if (!Number.isFinite(value)) return NaN;
  return Number(value.toFixed(precision));
}

export function buildSteps(time: DecimalTimeInput, totalSeconds: number): string[] {
  const t = normalizeTimeInput(time);
  const hourSec = t.hours * SEC_H;
  const minSec = t.minutes * SEC_M;
  const decimalHours = totalSeconds / SEC_H;
  const rounded = roundDisplay(decimalHours);

  return [
    `Convert hours into seconds: ${t.hours} × 3600 = ${hourSec} seconds.`,
    `Convert minutes into seconds: ${t.minutes} × 60 = ${minSec} seconds.`,
    `Add seconds: ${hourSec} + ${minSec} + ${t.seconds} = ${totalSeconds} seconds.`,
    `Convert total seconds into decimal hours: ${totalSeconds} ÷ 3600 = ${decimalHours}.`,
    `Round to ${DISPLAY_PRECISION} decimal places: ${rounded} decimal hours.`,
    `Decimal minutes = ${totalSeconds} ÷ 60 = ${totalSeconds / SEC_M}.`,
    `Decimal seconds = ${totalSeconds}.`,
  ];
}

export function convertClockTimeToDecimal(
  input: DecimalTimeInput
): DecimalTimeResult {
  const t = normalizeTimeInput(input);
  const totalSeconds = calculateTotalSeconds(t);
  const decimalHours = totalSeconds / SEC_H;
  const decimalMinutes = totalSeconds / SEC_M;
  const fractionalHour = t.minutes / SEC_M + t.seconds / SEC_H;
  const fractionalMinute = t.seconds / SEC_M;

  const formattedHours = formatDecimalValue(decimalHours);
  const formattedMinutes = formatDecimalValue(decimalMinutes);
  const formattedSeconds = String(totalSeconds);
  const formattedFractionalHour = formatDecimalValue(fractionalHour);
  const formattedFractionalMinute = formatDecimalValue(fractionalMinute);

  return {
    isValid: true,
    totalSeconds,
    decimalHours,
    decimalMinutes,
    decimalSeconds: totalSeconds,
    fractionalHour,
    fractionalMinute,
    formattedHours,
    formattedMinutes,
    formattedSeconds,
    formattedFractionalHour,
    formattedFractionalMinute,
    primaryLabel: `${formattedHours} hrs · ${formattedMinutes} min · ${formattedSeconds} sec`,
    steps: buildSteps(t, totalSeconds),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  input: { hours: string; minutes: string; seconds: string },
  result: DecimalTimeResult,
  pageUrl: string
): string {
  return [
    'Decimal Time Converter — Omega Calculators',
    '',
    `Clock time: ${input.hours}:${input.minutes}:${input.seconds}`,
    `Decimal hours: ${result.formattedHours} hrs`,
    `Decimal minutes: ${result.formattedMinutes} min`,
    `Decimal seconds: ${result.formattedSeconds} sec`,
    `Total seconds: ${result.totalSeconds}`,
    `Fractional hour: ${result.formattedFractionalHour}`,
    `Fractional minute: ${result.formattedFractionalMinute}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
