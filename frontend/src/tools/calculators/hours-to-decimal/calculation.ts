/**
 * Hours↔decimal engine — reuses time-to-decimal formatting + HMS→decimal math.
 */

import {
  convertTimeToDecimal,
  formatDecimalValue,
} from '../time-to-decimal/calculation';
import type {
  ConversionMode,
  DecimalField,
  HoursToDecimalResult,
} from './types';
import { DISCLAIMER, DISPLAY_PRECISION, MODEL_NOTE } from './types';

export { formatDecimalValue, DISPLAY_PRECISION };

const SEC_H = 3600;
const SEC_M = 60;

export function totalSecondsToClock(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const safe = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(safe / SEC_H);
  const minutes = Math.floor((safe % SEC_H) / SEC_M);
  const seconds = safe % SEC_M;
  return { hours, minutes, seconds };
}

export function decimalValueToTotalSeconds(
  value: number,
  field: DecimalField
): number {
  if (!(value >= 0) || !Number.isFinite(value)) {
    throw new Error('Invalid decimal value');
  }
  if (field === 'decimalHours') return value * SEC_H;
  if (field === 'decimalMinutes') return value * SEC_M;
  return value;
}

export function buildHoursToDecimalSteps(
  h: number,
  m: number,
  s: number,
  decimalHours: number
): string[] {
  return [
    `Decimal hours = ${h} + (${m}/60) + (${s}/3600) = ${formatDecimalValue(decimalHours)}`,
    `Decimal minutes = (${h}×60) + ${m} + (${s}/60)`,
    `Decimal seconds = (${h}×3600) + (${m}×60) + ${s}`,
  ];
}

export function buildDecimalToHoursSteps(
  value: number,
  field: DecimalField,
  clock: { hours: number; minutes: number; seconds: number }
): string[] {
  if (field === 'decimalHours') {
    return [
      `${formatDecimalValue(value)} decimal hours × 3600 = ${formatDecimalValue(value * SEC_H)} seconds`,
      `${formatDecimalValue(value)} × 60 = ${formatDecimalValue(value * 60)} minutes`,
      `= ${clock.hours} hours + ${clock.minutes} minutes + ${clock.seconds} seconds`,
    ];
  }
  if (field === 'decimalMinutes') {
    return [
      `${formatDecimalValue(value)} decimal minutes × 60 = ${formatDecimalValue(value * SEC_M)} seconds`,
      `= ${clock.hours} hours + ${clock.minutes} minutes + ${clock.seconds} seconds`,
    ];
  }
  return [
    `${formatDecimalValue(value)} decimal seconds`,
    `= ${clock.hours} hours + ${clock.minutes} minutes + ${clock.seconds} seconds`,
  ];
}

export function calculateHoursToDecimal(
  hours: number,
  minutes: number,
  seconds: number
): HoursToDecimalResult {
  const r = convertTimeToDecimal({ hours, minutes, seconds });
  return {
    mode: 'hours-to-decimal',
    clockHours: hours,
    clockMinutes: minutes,
    clockSeconds: seconds,
    decimalHours: r.decimalHours,
    decimalMinutes: r.decimalMinutes,
    decimalSeconds: r.decimalSeconds,
    formattedDecimalHours: r.formattedHours,
    formattedDecimalMinutes: r.formattedMinutes,
    formattedDecimalSeconds: r.formattedSeconds,
    formattedClock: `${hours}h ${minutes}m ${seconds}s`,
    primaryLabel: r.primaryLabel,
    steps: buildHoursToDecimalSteps(hours, minutes, seconds, r.decimalHours),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateDecimalToHours(
  value: number,
  field: DecimalField
): HoursToDecimalResult {
  const totalSecExact = decimalValueToTotalSeconds(value, field);
  const clock = totalSecondsToClock(totalSecExact);
  const r = convertTimeToDecimal(clock);
  return {
    mode: 'decimal-to-hours',
    clockHours: clock.hours,
    clockMinutes: clock.minutes,
    clockSeconds: clock.seconds,
    decimalHours: r.decimalHours,
    decimalMinutes: r.decimalMinutes,
    decimalSeconds: r.decimalSeconds,
    formattedDecimalHours: r.formattedHours,
    formattedDecimalMinutes: r.formattedMinutes,
    formattedDecimalSeconds: r.formattedSeconds,
    formattedClock: `${clock.hours} hrs ${clock.minutes} min ${clock.seconds} sec`,
    primaryLabel: `${clock.hours} hrs ${clock.minutes} min ${clock.seconds} sec`,
    steps: buildDecimalToHoursSteps(value, field, clock),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  mode: ConversionMode,
  result: HoursToDecimalResult,
  pageUrl: string
): string {
  return [
    'Hours to Decimal Calculator — Omega Calculators',
    '',
    `Mode: ${mode === 'hours-to-decimal' ? 'Hours to decimal' : 'Decimal to hours'}`,
    `Clock: ${result.formattedClock}`,
    `Decimal hours: ${result.formattedDecimalHours} hrs`,
    `Decimal minutes: ${result.formattedDecimalMinutes} min`,
    `Decimal seconds: ${result.formattedDecimalSeconds} sec`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
