/**
 * Pure New Year countdown engine — next local Jan 1 00:00:00 from From.
 */

import {
  formatLocalDateTimeLabel,
  getClockComponents,
  parseLocalDateTime,
} from '@/tools/calculators/date-countdown/calculation';
import type { NewYearCountdownResult } from './types';
import {
  CELEBRATION_MESSAGE,
  DISCLAIMER,
  MODEL_NOTE,
  pad2,
} from './types';

export { parseLocalDateTime, formatLocalDateTimeLabel, getClockComponents };

/**
 * Next New Year midnight in local time relative to `fromMs`.
 * If From is on/after that year's Jan 1 00:00:00, target advances to the following year.
 */
export function getNextNewYearMs(fromMs: number): number {
  const from = new Date(fromMs);
  const year = from.getFullYear();
  let candidate = new Date(year, 0, 1, 0, 0, 0, 0).getTime();
  if (fromMs >= candidate) {
    candidate = new Date(year + 1, 0, 1, 0, 0, 0, 0).getTime();
  }
  return candidate;
}

export function getTimezoneLabel(ms = Date.now()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZoneName: 'short',
    }).formatToParts(new Date(ms));
    const tz = parts.find((p) => p.type === 'timeZoneName')?.value;
    return tz ?? 'local time';
  } catch {
    return 'local time';
  }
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

export function formatNewYearTargetLabel(targetMs: number): string {
  const d = new Date(targetMs);
  return `January 1, ${d.getFullYear()} at 12:00:00 AM`;
}

export function calculateNewYearCountdown(
  fromMs: number
): NewYearCountdownResult {
  const targetMs = getNextNewYearMs(fromMs);
  const totalMilliseconds = Math.max(0, targetMs - fromMs);
  const clock = getClockComponents(totalMilliseconds);
  const isZero = totalMilliseconds === 0;
  // Floor to whole seconds — last second of the year shows all zeros.
  const isCelebration =
    isZero ||
    (clock.days === 0 &&
      clock.hours === 0 &&
      clock.minutes === 0 &&
      clock.seconds === 0 &&
      totalMilliseconds < 1000);

  const targetYear = new Date(targetMs).getFullYear();
  const formattedResult = formatCountdown(clock);
  const statusLabel = isCelebration
    ? CELEBRATION_MESSAGE
    : 'Only… until the New Year celebration.';

  return {
    isValid: true,
    isCelebration,
    isZero,
    totalMilliseconds,
    totalSeconds: totalMilliseconds / 1000,
    days: clock.days,
    hours: clock.hours,
    minutes: clock.minutes,
    seconds: clock.seconds,
    targetYear,
    targetLabel: formatNewYearTargetLabel(targetMs),
    fromLabel: formatLocalDateTimeLabel(fromMs),
    timezoneLabel: getTimezoneLabel(fromMs),
    formattedResult,
    statusLabel,
    celebrationMessage: CELEBRATION_MESSAGE,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: NewYearCountdownResult,
  pageUrl: string
): string {
  const lines = [
    'New Year Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `Target: ${result.targetLabel} (${result.timezoneLabel})`,
    '',
  ];

  if (result.isCelebration) {
    lines.push(result.celebrationMessage);
  } else {
    lines.push(
      'Only…',
      `${result.days} day(s)`,
      `${result.hours} hour(s)`,
      `${result.minutes} minute(s)`,
      `${result.seconds} second(s)`,
      'Until the New Year celebration.',
      '',
      result.formattedResult
    );
  }

  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}

/** Test helper: build local datetime-local string for Y-M-D H:M:S. */
export function localDatetime(
  year: number,
  month: number,
  day: number,
  hour = 0,
  minute = 0,
  second = 0
): string {
  return `${year}-${pad2(month)}-${pad2(day)}T${pad2(hour)}:${pad2(minute)}:${pad2(second)}`;
}
