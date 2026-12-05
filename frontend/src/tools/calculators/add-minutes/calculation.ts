import type { AddMinutesResult, TimeUnit } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const SEC: Record<TimeUnit, number> = {
  seconds: 1,
  minutes: 60,
  hours: 3600,
  days: 86_400,
};

const UNIT_SHORT: Record<TimeUnit, string> = {
  seconds: 'sec',
  minutes: 'min',
  hours: 'hr',
  days: 'day',
};

const UNIT_LONG: Record<TimeUnit, [string, string]> = {
  seconds: ['second', 'seconds'],
  minutes: ['minute', 'minutes'],
  hours: ['hour', 'hours'],
  days: ['day', 'days'],
};

export function convertToBaseUnit(value: number, unit: TimeUnit): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid duration');
  }
  if (!(unit in SEC)) throw new Error('Unsupported unit');
  return Math.round(value * SEC[unit]);
}

export function convertFromBaseUnit(
  totalSeconds: number,
  unit: TimeUnit
): number {
  if (!Number.isFinite(totalSeconds)) throw new Error('Invalid total');
  if (!(unit in SEC)) throw new Error('Unsupported unit');
  return totalSeconds / SEC[unit];
}

export function trimFixed(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '0';
  if (Number.isInteger(n)) return String(n);
  const s = n.toFixed(digits);
  return s.replace(/\.?0+$/, '') || '0';
}

export function formatTimeResult(value: number, unit: TimeUnit): string {
  if (!Number.isFinite(value)) throw new Error('Invalid value');
  // Avoid negative zero
  const v = Object.is(value, -0) || value === 0 ? 0 : value;
  const sign = v < 0 ? '−' : '';
  const abs = Math.abs(v);
  const [one, many] = UNIT_LONG[unit];
  const label = abs === 1 ? one : many;
  return `${sign}${trimFixed(abs)} ${label}`;
}

export function formatEntryLabel(
  value: number,
  unit: TimeUnit,
  sign: 1 | -1
): string {
  const prefix = sign < 0 ? '−' : '';
  return `${prefix}${trimFixed(value)} ${UNIT_SHORT[unit]}`;
}

export function calculateTimeTotal(
  entries: readonly { value: number; unit: TimeUnit; sign: 1 | -1 }[],
  resultUnit: TimeUnit
): AddMinutesResult {
  let totalSeconds = 0;
  for (const e of entries) {
    totalSeconds += e.sign * convertToBaseUnit(e.value, e.unit);
  }
  // Normalize -0
  if (totalSeconds === 0) totalSeconds = 0;

  const totalValue = convertFromBaseUnit(totalSeconds, resultUnit);
  const displayValue = totalValue === 0 ? 0 : totalValue;

  return {
    totalSeconds,
    totalValue: displayValue,
    resultUnit,
    formattedResult: formatTimeResult(displayValue, resultUnit),
    isNegative: totalSeconds < 0,
    entriesCount: entries.length,
    entryLabels: entries.map((e) =>
      formatEntryLabel(e.value, e.unit, e.sign)
    ),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AddMinutesResult,
  pageUrl: string
): string {
  return [
    'Add Minutes Calculator — Omega Calculators',
    '',
    ...result.entryLabels.map((label, i) => `Time ${i + 1}: ${label}`),
    '',
    `Result: ${result.formattedResult}`,
    `Total seconds (base): ${result.totalSeconds}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
