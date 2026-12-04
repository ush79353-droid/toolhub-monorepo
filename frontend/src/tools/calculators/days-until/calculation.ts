import {
  calendarDayIndex,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../calendar-countdown/calculation';
import type { DaysUntilDirection, DaysUntilResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { isValidDate, formatLongDate, parseDateOnly, calendarDayIndex };

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function calculateDaysUntil(
  fromIso: string,
  toIso: string
): DaysUntilResult {
  const signedDays = calendarDayIndex(toIso) - calendarDayIndex(fromIso);
  const totalDays = Math.abs(signedDays);
  const isPastDate = signedDays < 0;

  let direction: DaysUntilDirection;
  if (signedDays === 0) direction = 'same-day';
  else if (signedDays > 0) direction = 'future';
  else direction = 'past';

  const directionLabel =
    direction === 'same-day'
      ? 'Same calendar day'
      : direction === 'future'
        ? 'Days until To (future)'
        : 'To is before From (days since; signed negative)';

  let primaryLabel: string;
  if (signedDays === 0) {
    primaryLabel = '0 days';
  } else if (direction === 'future') {
    primaryLabel =
      totalDays === 1
        ? '1 day'
        : `${totalDays.toLocaleString('en-US')} days`;
  } else {
    primaryLabel =
      totalDays === 1
        ? '1 day since (past)'
        : `${totalDays.toLocaleString('en-US')} days since (past)`;
  }

  return {
    signedDays,
    totalDays,
    isPastDate,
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
  result: DaysUntilResult,
  pageUrl: string
): string {
  return [
    'Days Until Calculator — Omega Calculators',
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
