import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import {
  calendarDayDiff,
  formatDateDisplay,
  isValidIsoDate,
  weekdayUtc,
} from '@/tools/calculators/deadline/calculation';
import type { Weekday } from '@/tools/calculators/deadline/types';
import {
  interpretationFor,
  statusFromSlack,
  UNIT_LABELS,
  type DurationUnit,
  type SlackCalendarMode,
  type SlackDateResult,
  type SlackDurationResult,
  type SlackTimeResult,
} from './types';

const DEFAULT_WEEKENDS: ReadonlySet<Weekday> = new Set([0, 6]);

export function parseHolidaysCsv(csv: string): {
  holidays: string[];
  invalid: string[];
} {
  const holidays: string[] = [];
  const invalid: string[] = [];
  const seen = new Set<string>();
  for (const part of csv.split(/[\n,;]+/)) {
    const t = part.trim();
    if (!t) continue;
    if (!isValidIsoDate(t)) {
      invalid.push(t);
      continue;
    }
    if (!seen.has(t)) {
      seen.add(t);
      holidays.push(t);
    }
  }
  holidays.sort();
  return { holidays, invalid };
}

function isWorkingDay(
  iso: string,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): boolean {
  if (holidays.has(iso)) return false;
  return !weekends.has(weekdayUtc(iso));
}

/**
 * Signed working-day difference in (from, to] / (to, from] style:
 * walk each calendar day from EST toward LST and count working days with sign.
 * Same date → 0. Does not invent jurisdiction holidays.
 */
export function signedWorkingDayDiff(
  earliestIso: string,
  latestIso: string,
  holidays: readonly string[],
  weekends: ReadonlySet<Weekday> = DEFAULT_WEEKENDS
): number {
  const diff = calendarDayDiff(earliestIso, latestIso);
  if (diff === 0) return 0;
  const step = diff > 0 ? 1 : -1;
  const holidaySet = new Set(holidays);
  let count = 0;
  let cursor = earliestIso;
  for (let i = 0; i < Math.abs(diff); i += 1) {
    cursor = addDaysToIsoDate(cursor, step);
    if (isWorkingDay(cursor, weekends, holidaySet)) count += 1;
  }
  return step * count;
}

export function computeDateSlack(args: {
  earliestStart: string;
  latestStart: string;
  calendarMode: SlackCalendarMode;
  holidays?: readonly string[];
}): SlackDateResult {
  const est = args.earliestStart.trim();
  const lst = args.latestStart.trim();
  if (!isValidIsoDate(est) || !isValidIsoDate(lst)) {
    throw new Error('Invalid ISO dates');
  }
  const holidays = args.holidays ?? [];
  const slackDays =
    args.calendarMode === 'working'
      ? signedWorkingDayDiff(est, lst, holidays)
      : calendarDayDiff(est, lst);
  const status = statusFromSlack(slackDays);
  const basisLabel =
    args.calendarMode === 'working'
      ? `Working days (Sat/Sun excluded${holidays.length ? `; ${holidays.length} holiday(s) excluded` : ''})`
      : 'Calendar days';
  return {
    kind: 'dates',
    slackDays,
    status,
    calendarMode: args.calendarMode,
    earliestStart: est,
    latestStart: lst,
    earliestDisplay: formatDateDisplay(est),
    latestDisplay: formatDateDisplay(lst),
    basisLabel,
    interpretation: interpretationFor(status),
    holidayCount: holidays.length,
  };
}

export function computeDurationSlack(args: {
  earliest: number;
  latest: number;
  unit: DurationUnit;
}): SlackDurationResult {
  if (!Number.isFinite(args.earliest) || !Number.isFinite(args.latest)) {
    throw new Error('Invalid durations');
  }
  const slackValue = args.latest - args.earliest;
  const status = statusFromSlack(slackValue);
  return {
    kind: 'duration',
    slackValue,
    unit: args.unit,
    status,
    earliest: args.earliest,
    latest: args.latest,
    interpretation: interpretationFor(status),
  };
}

export function formatSlackValue(
  result: SlackTimeResult
): string {
  if (result.kind === 'dates') {
    const n = result.slackDays;
    const abs = Math.abs(n);
    const unit = abs === 1 ? 'day' : 'days';
    return `${n} ${unit}`;
  }
  const n = result.slackValue;
  const label = UNIT_LABELS[result.unit].toLowerCase();
  return `${n} ${label}`;
}

export function formatResultSummary(
  result: SlackTimeResult,
  pageUrl: string
): string {
  const lines = ['Slack Time Calculator — Omega Calculators'];
  if (result.kind === 'dates') {
    lines.push(`Earliest Start: ${result.earliestDisplay}`);
    lines.push(`Latest Start: ${result.latestDisplay}`);
    lines.push(`Slack Time: ${formatSlackValue(result)} (${result.basisLabel})`);
    lines.push(
      `Status: ${result.status === 'positive' ? 'Positive Slack' : result.status === 'negative' ? 'Negative Slack' : 'Zero Slack'}`
    );
  } else {
    lines.push(
      `Earliest Start: ${result.earliest} ${UNIT_LABELS[result.unit].toLowerCase()}`
    );
    lines.push(
      `Latest Start: ${result.latest} ${UNIT_LABELS[result.unit].toLowerCase()}`
    );
    lines.push(`Slack Time: ${formatSlackValue(result)}`);
    lines.push(
      `Status: ${result.status === 'positive' ? 'Positive Slack' : result.status === 'negative' ? 'Negative Slack' : 'Zero Slack'}`
    );
  }
  lines.push(pageUrl);
  return lines.join('\n');
}

export { isValidIsoDate, calendarDayDiff };
