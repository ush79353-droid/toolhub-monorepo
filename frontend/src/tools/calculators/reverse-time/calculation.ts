import type {
  ReverseTimeFieldResult,
  ReverseTimeInput,
  ReverseTimeResult,
  TimeUnit,
} from './types';
import {
  DISCLAIMER,
  MODEL_NOTE,
  SECONDS_PER_UNIT,
  TIME_UNIT_FIELDS,
  UNIT_LABEL,
} from './types';

export function calculateReciprocal(frequency: number): number {
  if (!(frequency > 0) || !Number.isFinite(frequency)) {
    throw new Error('Frequency must be a finite positive number');
  }
  const t = 1 / frequency;
  if (!Number.isFinite(t)) {
    throw new Error('Interval is not finite');
  }
  return t;
}

export function convertToSeconds(value: number, unit: TimeUnit): number {
  return value * SECONDS_PER_UNIT[unit];
}

export function convertFromSeconds(seconds: number, unit: TimeUnit): number {
  return seconds / SECONDS_PER_UNIT[unit];
}

/** Format for display: trim noise without false precision. */
export function formatIntervalNumber(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  if (abs !== 0 && (abs >= 1e6 || abs < 1e-4)) {
    return n.toExponential(4).replace(/\.?0+e/, 'e');
  }
  const rounded = Number(n.toPrecision(8));
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded);
}

export function pluralUnit(unit: TimeUnit, value: number): string {
  const base = UNIT_LABEL[unit];
  return Math.abs(value) === 1 ? base : `${base}s`;
}

export function formatReverseTimeResult(result: ReverseTimeFieldResult): string {
  return result.primaryLine;
}

export function calculateReverseTime(
  value: number,
  unit: TimeUnit
): ReverseTimeFieldResult {
  const intervalValue = calculateReciprocal(value);
  const secondsPerOccurrence = convertToSeconds(intervalValue, unit);
  const frequencyHz = 1 / secondsPerOccurrence;

  const equivalentLines = (Object.keys(SECONDS_PER_UNIT) as TimeUnit[])
    .filter((u) => u !== unit)
    .map((u) => {
      const v = convertFromSeconds(secondsPerOccurrence, u);
      return `${formatIntervalNumber(v)} ${pluralUnit(u, v)} per event`;
    });

  return {
    unit,
    inputValue: value,
    intervalValue,
    intervalUnit: unit,
    secondsPerOccurrence,
    frequencyHz,
    label: TIME_UNIT_FIELDS.find((f) => f.unit === unit)?.label ?? unit,
    primaryLine: `${formatIntervalNumber(intervalValue)} ${pluralUnit(unit, intervalValue)} per event`,
    equivalentLines,
  };
}

export function parsePositiveNumber(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t)) {
    return Number.NaN;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) return Number.NaN;
  return n;
}

export function evaluateReverseTimeInput(
  input: ReverseTimeInput
): ReverseTimeResult {
  const fieldResults: ReverseTimeFieldResult[] = [];

  for (const field of TIME_UNIT_FIELDS) {
    const raw = input[field.inputKey].trim();
    if (raw === '') continue;
    const n = parsePositiveNumber(raw);
    if (n === null || Number.isNaN(n) || n <= 0) continue;
    fieldResults.push(calculateReverseTime(n, field.unit));
  }

  const secondaryLines =
    fieldResults.length === 0
      ? [
          'Enter a positive frequency in any field (events per that unit) to see the interval between events.',
        ]
      : fieldResults.map(
          (r) =>
            `${formatIntervalNumber(r.inputValue)} ${r.label.replace('Time per ', '')} → ${r.primaryLine}`
        );

  return {
    fieldResults,
    primaryLabel:
      fieldResults.length === 0
        ? '—'
        : fieldResults.length === 1
          ? fieldResults[0]!.primaryLine
          : `${fieldResults.length} intervals`,
    secondaryLines,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ReverseTimeResult,
  pageUrl: string
): string {
  const lines = [
    'Reverse Time Calculator — Omega Calculators',
    '',
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ];
  return lines.join('\n');
}
