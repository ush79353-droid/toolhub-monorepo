/**
 * Pregnancy countdown engine — LMP + 280 or direct EDD countdown.
 * Date-only UTC calendar arithmetic via shared helpers.
 */

import { addDaysToIsoDate } from '../loan/calculation';
import {
  calendarDayIndex,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../calendar-countdown/calculation';
import {
  DISCLAIMER,
  LMP_GESTATION_DAYS,
  MODEL_NOTE,
  type PregnancyCountdownMode,
  type PregnancyCountdownResult,
  type PregnancyCountdownStatus,
} from './types';

export {
  isValidDate,
  formatLongDate,
  parseDateOnly,
  calendarDayIndex,
  addDaysToIsoDate,
  LMP_GESTATION_DAYS,
};

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function exclusiveDaysBetween(fromIso: string, toIso: string): number {
  return calendarDayIndex(toIso) - calendarDayIndex(fromIso);
}

export function estimatedDueDateFromLmp(lmpIso: string): string {
  return addDaysToIsoDate(lmpIso, LMP_GESTATION_DAYS);
}

export function lmpEquivalentFromDue(dueIso: string): string {
  return addDaysToIsoDate(dueIso, -LMP_GESTATION_DAYS);
}

function weeksAndDays(totalDays: number): {
  weeks: number;
  days: number;
  label: string;
} {
  const safe = Math.max(0, totalDays);
  const weeks = Math.floor(safe / 7);
  const days = safe % 7;
  const label =
    days === 0
      ? `${weeks} week${weeks === 1 ? '' : 's'}`
      : `${weeks} week${weeks === 1 ? '' : 's'} and ${days} day${days === 1 ? '' : 's'}`;
  return { weeks, days, label };
}

export function calculatePregnancyCountdown(
  fromIso: string | null,
  toIso: string | null,
  asOfIso: string
): PregnancyCountdownResult {
  if (!fromIso && !toIso) {
    throw new Error('Missing dates');
  }

  let mode: PregnancyCountdownMode;
  let lmpIso: string;
  let dueDateIso: string;
  let eddComputedFromLmp = false;

  if (fromIso && toIso) {
    mode = 'lmp-and-due';
    lmpIso = fromIso;
    dueDateIso = toIso;
  } else if (fromIso) {
    mode = 'lmp';
    lmpIso = fromIso;
    dueDateIso = estimatedDueDateFromLmp(fromIso);
    eddComputedFromLmp = true;
  } else {
    mode = 'direct-due';
    dueDateIso = toIso!;
    lmpIso = lmpEquivalentFromDue(dueDateIso);
  }

  const elapsedDays = exclusiveDaysBetween(lmpIso, asOfIso);
  const { weeks: completedWeeks, days: remainingDaysInWeek, label: gestationalLabel } =
    weeksAndDays(elapsedDays);

  const signedDaysRemaining = exclusiveDaysBetween(asOfIso, dueDateIso);

  let status: PregnancyCountdownStatus;
  let statusLabel: string;
  let primaryLabel: string;
  let daysRemaining = 0;
  let daysOverdue = 0;

  if (signedDaysRemaining > 0) {
    status = 'remaining';
    daysRemaining = signedDaysRemaining;
    statusLabel = 'Estimated due date is ahead';
    primaryLabel =
      daysRemaining === 1
        ? '1 day remaining'
        : `${daysRemaining.toLocaleString('en-US')} days remaining`;
  } else if (signedDaysRemaining === 0) {
    status = 'due-today';
    statusLabel = 'Estimated due date is today';
    primaryLabel = '0 days remaining — estimated due date is today';
  } else {
    status = 'overdue';
    daysOverdue = Math.abs(signedDaysRemaining);
    statusLabel =
      'Your estimated due date has passed (educational calendar status only—not a medical assessment)';
    primaryLabel =
      daysOverdue === 1
        ? 'Estimated due date passed 1 day ago'
        : `Estimated due date passed ${daysOverdue.toLocaleString('en-US')} days ago`;
  }

  const progressPercent = Math.min(
    100,
    Math.max(0, (elapsedDays / LMP_GESTATION_DAYS) * 100)
  );

  return {
    mode,
    asOfIso,
    asOfLabel: formatLongDate(asOfIso),
    lmpIso,
    lmpLabel: formatLongDate(lmpIso),
    dueDateIso,
    dueDateLabel: formatLongDate(dueDateIso),
    elapsedDays,
    completedWeeks,
    remainingDaysInWeek,
    gestationalLabel,
    signedDaysRemaining,
    daysRemaining,
    daysOverdue,
    status,
    statusLabel,
    primaryLabel,
    progressPercent: Math.round(progressPercent * 10) / 10,
    eddComputedFromLmp,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PregnancyCountdownResult,
  pageUrl: string
): string {
  return [
    'Pregnancy Countdown Calculator — Omega Calculators',
    '',
    `As of: ${result.asOfLabel}`,
    `LMP reference: ${result.lmpLabel}${result.mode === 'direct-due' ? ' (EDD − 280)' : ''}`,
    `Estimated due date: ${result.dueDateLabel}${result.eddComputedFromLmp ? ' (LMP + 280)' : ''}`,
    `Gestational age: ${result.gestationalLabel} (${result.elapsedDays} days)`,
    `Countdown: ${result.primaryLabel}`,
    `Progress vs 40-week estimate: ${result.progressPercent}%`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
