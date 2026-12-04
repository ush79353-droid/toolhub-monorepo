/**
 * Hour countdown engine — reuses countdown local-datetime parsing.
 * Primary answer = total elapsed hours from wall-clock timestamps.
 */

import {
  formatLocalDateTimeLabel,
  getCountdownComponents,
  parseLocalDateTime,
} from '../countdown/calculation';
import type { HourCountdownResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { parseLocalDateTime, formatLocalDateTimeLabel };

export function formatHoursLabel(totalHours: number): string {
  if (!Number.isFinite(totalHours)) return '—';
  if (totalHours === 0) return '0 hours';
  const rounded =
    Math.abs(totalHours - Math.round(totalHours)) < 1e-9
      ? Math.round(totalHours)
      : Number(totalHours.toFixed(6));
  const n = Number.isInteger(rounded)
    ? String(rounded)
    : String(rounded).replace(/\.?0+$/, '');
  return `${n} hour${rounded === 1 ? '' : 's'}`;
}

export function formatDaysHoursBreakdown(
  days: number,
  hours: number
): string {
  const dLabel = `${days} day${days === 1 ? '' : 's'}`;
  const hLabel = `${hours} hour${hours === 1 ? '' : 's'}`;
  if (days === 0) return hLabel;
  if (hours === 0) return dLabel;
  return `${dLabel}, ${hLabel}`;
}

export function calculateHourCountdown(
  fromMs: number,
  toMs: number
): HourCountdownResult {
  const diff = toMs - fromMs;
  const totalMilliseconds = Math.max(0, diff);
  const parts = getCountdownComponents(totalMilliseconds);
  const totalSeconds = totalMilliseconds / 1000;
  const totalMinutes = totalMilliseconds / 60000;
  const totalHours = totalMilliseconds / 3600000;
  const totalDays = totalMilliseconds / 86400000;
  const isZero = totalMilliseconds === 0;

  return {
    totalMilliseconds,
    totalSeconds,
    totalMinutes,
    totalHours,
    totalDays,
    days: parts.days,
    hours: parts.hours,
    minutes: parts.minutes,
    seconds: parts.seconds,
    isZero,
    isValid: true,
    formattedHours: formatHoursLabel(totalHours),
    formattedBreakdown: formatDaysHoursBreakdown(parts.days, parts.hours),
    fromLabel: formatLocalDateTimeLabel(fromMs),
    toLabel: formatLocalDateTimeLabel(toMs),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: HourCountdownResult,
  pageUrl: string
): string {
  return [
    'Hour Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    '',
    `Total hours: ${result.formattedHours}`,
    `Breakdown: ${result.formattedBreakdown}`,
    `Days: ${result.days}`,
    `Remaining hours: ${result.hours}`,
    `Total minutes: ${result.totalMinutes}`,
    `Total seconds: ${result.totalSeconds}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
