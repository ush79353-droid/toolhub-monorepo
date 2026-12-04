/**
 * Pure vacation-countdown engine — reuses date-countdown arithmetic.
 */

import {
  calculateDateDifference,
  formatLocalDateTimeLabel,
  getClockComponents,
  parseLocalDateTime,
} from '@/tools/calculators/date-countdown/calculation';
import type { VacationCountdownResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  parseLocalDateTime,
  formatLocalDateTimeLabel,
  getClockComponents,
  calculateDateDifference,
};

export function getTotalMilliseconds(fromMs: number, toMs: number): number {
  return Math.abs(toMs - fromMs);
}

export function getTotalSeconds(fromMs: number, toMs: number): number {
  return getTotalMilliseconds(fromMs, toMs) / 1000;
}

export function getTotalMinutes(fromMs: number, toMs: number): number {
  return getTotalMilliseconds(fromMs, toMs) / 60_000;
}

export function getTotalHours(fromMs: number, toMs: number): number {
  return getTotalMilliseconds(fromMs, toMs) / 3_600_000;
}

export function getTotalDays(fromMs: number, toMs: number): number {
  return getTotalMilliseconds(fromMs, toMs) / 86_400_000;
}

export function formatCountdown(parts: {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}): string {
  return [
    `${parts.days} day${parts.days === 1 ? '' : 's'}`,
    `${parts.hours} hour${parts.hours === 1 ? '' : 's'}`,
    `${parts.minutes} minute${parts.minutes === 1 ? '' : 's'}`,
    `${parts.seconds} second${parts.seconds === 1 ? '' : 's'}`,
  ].join(', ');
}

export function calculateVacationCountdown(
  fromMs: number,
  toMs: number
): VacationCountdownResult {
  const base = calculateDateDifference(fromMs, toMs);

  const statusLabel = base.isZero
    ? 'From and To are the same moment.'
    : base.isPast
      ? 'Your vacation has already started.'
      : 'Your vacation starts in:';

  const formattedResult = base.isPast
    ? 'Your vacation has already started.'
    : formatCountdown({
        days: base.days,
        hours: base.hours,
        minutes: base.minutes,
        seconds: base.seconds,
      });

  return {
    ...base,
    formattedResult,
    statusLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function validateDateTimeRange(
  fromIsoLocal: string,
  toIsoLocal: string
):
  | { ok: true; fromMs: number; toMs: number }
  | { ok: false; message: string } {
  const fromRaw = fromIsoLocal.trim();
  const toRaw = toIsoLocal.trim();
  if (!fromRaw) {
    return {
      ok: false,
      message: 'Please select a starting date and time.',
    };
  }
  if (!toRaw) {
    return {
      ok: false,
      message: 'Please select your vacation date and time.',
    };
  }
  const fromMs = parseLocalDateTime(fromRaw);
  const toMs = parseLocalDateTime(toRaw);
  if (fromMs == null) {
    return {
      ok: false,
      message: 'Please enter a valid date and time.',
    };
  }
  if (toMs == null) {
    return {
      ok: false,
      message: 'Please enter a valid date and time.',
    };
  }
  return { ok: true, fromMs, toMs };
}

export function formatResultSummary(
  result: VacationCountdownResult,
  pageUrl: string
): string {
  const lines = [
    'Vacation Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    result.statusLabel,
    '',
    result.formattedResult,
  ];

  if (!result.isPast) {
    lines.push(
      '',
      `Breakdown: ${result.days}d ${result.hours}h ${result.minutes}m ${result.seconds}s`,
      `Total days: ${result.totalDays}`,
      `Total hours: ${result.totalHours}`,
      `Total minutes: ${result.totalMinutes}`,
      `Total seconds: ${result.totalSeconds}`
    );
  }

  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}
