import {
  calendarDayIndex,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../calendar-countdown/calculation';
import type {
  DayCountdownDirection,
  DayCountdownResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { isValidDate, formatLongDate, parseDateOnly, calendarDayIndex };

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function calculateDayCountdown(
  fromIso: string,
  toIso: string
): DayCountdownResult {
  const signedDays = calendarDayIndex(toIso) - calendarDayIndex(fromIso);
  const absoluteDays = Math.abs(signedDays);

  let direction: DayCountdownDirection;
  if (signedDays === 0) direction = 'same-day';
  else if (signedDays > 0) direction = 'future';
  else direction = 'past';

  const directionLabel =
    direction === 'same-day'
      ? 'Same calendar day'
      : direction === 'future'
        ? 'Days remaining (To is after From)'
        : 'Days elapsed (To is before From)';

  let primaryLabel: string;
  if (signedDays === 0) {
    primaryLabel = '0 days';
  } else if (direction === 'future') {
    primaryLabel =
      absoluteDays === 1
        ? '1 day remaining'
        : `${absoluteDays.toLocaleString('en-US')} days remaining`;
  } else {
    primaryLabel =
      absoluteDays === 1
        ? '1 day elapsed'
        : `${absoluteDays.toLocaleString('en-US')} days elapsed`;
  }

  return {
    signedDays,
    absoluteDays,
    direction,
    fromDateIso: fromIso,
    toDateIso: toIso,
    fromLabel: formatLongDate(fromIso),
    toLabel: formatLongDate(toIso),
    primaryLabel,
    directionLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DayCountdownResult,
  pageUrl: string
): string {
  return [
    'Day Countdown Calculator — Omega Calculators',
    '',
    `From: ${result.fromLabel}`,
    `To: ${result.toLabel}`,
    `Result: ${result.primaryLabel}`,
    `Signed days (To − From): ${result.signedDays}`,
    `Direction: ${result.directionLabel}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
