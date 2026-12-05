import type { CountHoursResult, TimeUnit } from './types';
import { DISCLAIMER, MODEL_NOTE, TIME_UNIT_OPTIONS } from './types';

const SEC_PER: Record<TimeUnit, number> = {
  hours: 3600,
  minutes: 60,
  seconds: 1,
};

const UNIT_SHORT: Record<TimeUnit, string> = {
  hours: 'hrs',
  minutes: 'min',
  seconds: 'sec',
};

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function convertToSeconds(value: number, unit: TimeUnit): number {
  if (!Number.isFinite(value) || value < 0) return NaN;
  if (!(unit in SEC_PER)) return NaN;
  return value * SEC_PER[unit];
}

export function splitTotalSeconds(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const s = Math.max(0, roundN(totalSeconds, 9));
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s - hours * 3600) / 60);
  const seconds = roundN(s - hours * 3600 - minutes * 60, 6);
  return { hours, minutes, seconds };
}

export function formatTotalTime(totalSeconds: number): string {
  const { hours, minutes, seconds } = splitTotalSeconds(totalSeconds);
  const secLabel =
    Number.isInteger(seconds) || Math.abs(seconds - Math.round(seconds)) < 1e-9
      ? String(Math.round(seconds))
      : String(roundN(seconds, 3));
  return `${hours} hrs : ${minutes} min : ${secLabel} sec`;
}

export function formatTotalTimeWords(totalSeconds: number): string {
  const { hours, minutes, seconds } = splitTotalSeconds(totalSeconds);
  const bits: string[] = [];
  if (hours > 0) bits.push(`${hours} hour${hours === 1 ? '' : 's'}`);
  if (minutes > 0) bits.push(`${minutes} minute${minutes === 1 ? '' : 's'}`);
  const secInt =
    Math.abs(seconds - Math.round(seconds)) < 1e-9
      ? Math.round(seconds)
      : roundN(seconds, 3);
  if (secInt > 0 || bits.length === 0) {
    bits.push(`${secInt} second${secInt === 1 ? '' : 's'}`);
  }
  return bits.join(', ');
}

export function formatEntryLabel(value: number, unit: TimeUnit): string {
  return `${roundN(value, 6)} ${UNIT_SHORT[unit]}`;
}

export function isTimeUnit(u: string): u is TimeUnit {
  return TIME_UNIT_OPTIONS.some((o) => o.value === u);
}

export function calculateTotalTime(
  values: readonly { value: number; unit: TimeUnit }[],
  additional: { value: number; unit: TimeUnit }
): CountHoursResult {
  let totalSeconds = 0;
  for (const v of values) {
    const sec = convertToSeconds(v.value, v.unit);
    if (!Number.isFinite(sec)) throw new Error('Invalid time value');
    totalSeconds += sec;
  }
  const addSec = convertToSeconds(additional.value, additional.unit);
  if (!Number.isFinite(addSec)) throw new Error('Invalid additional time');
  totalSeconds += addSec;
  totalSeconds = roundN(totalSeconds, 9);
  if (totalSeconds === 0) totalSeconds = 0;

  const parts = splitTotalSeconds(totalSeconds);
  return {
    totalSeconds,
    totalHours: totalSeconds / 3600,
    totalMinutes: totalSeconds / 60,
    hours: parts.hours,
    minutes: parts.minutes,
    seconds: parts.seconds,
    formattedResult: formatTotalTime(totalSeconds),
    formattedCompact: formatTotalTimeWords(totalSeconds),
    entryLabels: values.map((v) => formatEntryLabel(v.value, v.unit)),
    additionalLabel: formatEntryLabel(additional.value, additional.unit),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: CountHoursResult,
  pageUrl: string
): string {
  return [
    'Count Hours Calculator — Omega Calculators',
    '',
    ...result.entryLabels.map((label, i) => `Time ${i + 1}: ${label}`),
    `Total Time (additional): ${result.additionalLabel}`,
    '',
    `Result: ${result.formattedResult}`,
    `Words: ${result.formattedCompact}`,
    `Total hours (decimal): ${roundN(result.totalHours, 6)}`,
    `Total minutes: ${roundN(result.totalMinutes, 6)}`,
    `Total seconds: ${roundN(result.totalSeconds, 6)}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
