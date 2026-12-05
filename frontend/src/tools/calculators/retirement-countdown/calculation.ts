/**
 * Pure retirement-countdown engine — reuses date-countdown arithmetic.
 */

import {
  calculateDateDifference,
  formatLocalDateTimeLabel,
  parseLocalDateTime,
} from '@/tools/calculators/date-countdown/calculation';
import type { RetirementCountdownResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  calculateDateDifference,
  parseLocalDateTime,
  formatLocalDateTimeLabel,
};

export function calculateRetirementCountdown(
  fromMs: number,
  toMs: number
): RetirementCountdownResult {
  const base = calculateDateDifference(fromMs, toMs);

  const statusLabel = base.isZero
    ? 'From and retirement date are the same moment.'
    : base.isPast
      ? 'Your retirement date has arrived.'
      : 'Your retirement countdown';

  const formattedResult = formatCountdownResult(base);

  return {
    ...base,
    formattedResult,
    statusLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateFullYears(fromMs: number, toMs: number): number {
  return calculateRetirementCountdown(fromMs, toMs).years;
}

export function calculateFullMonths(fromMs: number, toMs: number): number {
  return calculateRetirementCountdown(fromMs, toMs).months;
}

export function calculateRemainingDays(fromMs: number, toMs: number): number {
  return calculateRetirementCountdown(fromMs, toMs).days;
}

export function calculateRemainingHours(fromMs: number, toMs: number): number {
  return calculateRetirementCountdown(fromMs, toMs).hours;
}

export function calculateRemainingMinutes(
  fromMs: number,
  toMs: number
): number {
  return calculateRetirementCountdown(fromMs, toMs).minutes;
}

export function calculateRemainingSeconds(
  fromMs: number,
  toMs: number
): number {
  return calculateRetirementCountdown(fromMs, toMs).seconds;
}

export function formatCountdownResult(parts: {
  isPast: boolean;
  isZero: boolean;
  years: number;
  months: number;
  calendarDays: number;
  hours: number;
  minutes: number;
  seconds: number;
}): string {
  if (parts.isPast) return 'Your retirement date has arrived.';
  if (parts.isZero) return 'Zero remaining — From and To are the same.';
  return [
    `${parts.years} year${parts.years === 1 ? '' : 's'}`,
    `${parts.months} month${parts.months === 1 ? '' : 's'}`,
    `${parts.calendarDays} day${parts.calendarDays === 1 ? '' : 's'}`,
    `${parts.hours} hour${parts.hours === 1 ? '' : 's'}`,
    `${parts.minutes} minute${parts.minutes === 1 ? '' : 's'}`,
    `${parts.seconds} second${parts.seconds === 1 ? '' : 's'}`,
  ].join(', ');
}

export function getRetirementCountdownMessage(
  result: RetirementCountdownResult
): string {
  return result.statusLabel;
}

export function validateRetirementDates(
  fromIsoLocal: string,
  toIsoLocal: string
): { ok: true; fromMs: number; toMs: number } | { ok: false; message: string } {
  const fromRaw = fromIsoLocal.trim();
  const toRaw = toIsoLocal.trim();
  if (!fromRaw) {
    return { ok: false, message: 'Please select a starting date.' };
  }
  if (!toRaw) {
    return { ok: false, message: 'Please select your retirement date.' };
  }
  const fromMs = parseLocalDateTime(fromRaw);
  const toMs = parseLocalDateTime(toRaw);
  if (fromMs == null) {
    return {
      ok: false,
      message: 'Please enter a valid starting date and time.',
    };
  }
  if (toMs == null) {
    return {
      ok: false,
      message: 'Please enter a valid retirement date and time.',
    };
  }
  return { ok: true, fromMs, toMs };
}

export function formatResultSummary(
  result: RetirementCountdownResult,
  pageUrl: string
): string {
  const lines = [
    'Retirement Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `Retirement (To): ${result.toLabel}`,
    result.statusLabel,
    '',
    result.formattedResult,
  ];

  if (!result.isPast) {
    lines.push(
      '',
      `Calendar: ${result.years}y ${result.months}m ${result.calendarDays}d`,
      `Clock span: ${result.days}d ${result.hours}h ${result.minutes}m ${result.seconds}s`,
      `Weeks: ${result.weeks} (+ ${result.remainingDaysAfterWeeks} days)`
    );
  }

  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}
