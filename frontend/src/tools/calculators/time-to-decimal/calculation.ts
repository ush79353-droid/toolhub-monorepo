import type { DecimalTimeResult, TimeInput } from './types';
import { DISCLAIMER, DISPLAY_PRECISION, MODEL_NOTE } from './types';

const SEC_H = 3600;
const SEC_M = 60;

export function normalizeTimeInput(time: TimeInput): TimeInput {
  return {
    hours: Math.trunc(time.hours),
    minutes: Math.trunc(time.minutes),
    seconds: Math.trunc(time.seconds),
  };
}

export function validateTimeInput(time: TimeInput): boolean {
  try {
    assertValidTime(time);
    return true;
  } catch {
    return false;
  }
}

function assertValidTime(time: TimeInput): void {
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
export function calculateDecimalSeconds(time: TimeInput): number {
  assertValidTime(time);
  const t = normalizeTimeInput(time);
  return t.hours * SEC_H + t.minutes * SEC_M + t.seconds;
}

export function calculateDecimalHours(time: TimeInput): number {
  return calculateDecimalSeconds(time) / SEC_H;
}

export function calculateDecimalMinutes(time: TimeInput): number {
  return calculateDecimalSeconds(time) / SEC_M;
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

export function convertTimeToDecimal(time: TimeInput): DecimalTimeResult {
  const totalSeconds = calculateDecimalSeconds(time);
  const decimalHours = totalSeconds / SEC_H;
  const decimalMinutes = totalSeconds / SEC_M;
  const formattedHours = formatDecimalValue(decimalHours);
  const formattedMinutes = formatDecimalValue(decimalMinutes);
  const formattedSeconds = String(totalSeconds);

  return {
    decimalHours,
    decimalMinutes,
    decimalSeconds: totalSeconds,
    totalSeconds,
    formattedHours,
    formattedMinutes,
    formattedSeconds,
    primaryLabel: `${formattedHours} hrs · ${formattedMinutes} min · ${formattedSeconds} sec`,
    secondaryLines: [
      `Decimal hours: ${formattedHours} hrs`,
      `Decimal minutes: ${formattedMinutes} min`,
      `Decimal seconds: ${formattedSeconds} sec`,
      `Identity: decimalHours×3600 = decimalMinutes×60 = ${totalSeconds} s`,
    ],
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
    'Time to Decimal Calculator — Omega Calculators',
    '',
    `Clock time: ${input.hours}:${input.minutes}:${input.seconds}`,
    `Decimal hours: ${result.formattedHours}`,
    `Decimal minutes: ${result.formattedMinutes}`,
    `Decimal seconds: ${result.formattedSeconds}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
