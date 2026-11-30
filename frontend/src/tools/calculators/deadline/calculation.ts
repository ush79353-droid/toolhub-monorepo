/**
 * Deadline Calculator — pure date-only arithmetic (ADR-018).
 * Uses UTC calendar math via addDaysToIsoDate / addMonthsToIsoDate to avoid DST shifts.
 * Month/year: clamp-to-last-valid-day (Jan 31 + 1 month → Feb 28/29).
 * Custom holidays only — no invented jurisdiction calendars.
 */

import {
  addDaysToIsoDate,
  addMonthsToIsoDate,
} from '../loan/calculation';
import type {
  Adjustment,
  BreakdownDay,
  DayType,
  DeadlineInput,
  DeadlineResult,
  DeadlineStatus,
  Direction,
  DurationUnit,
  Weekday,
} from './types';
import { DEFAULT_WEEKEND, todayIsoLocal } from './types';

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MAX_DAY_SPAN = 36500; // ~100 years
const MAX_WALK = 200000;

export const LEGAL_NOTICE =
  'This calculator provides general date calculations and does not determine jurisdiction-specific legal filing deadlines. Always verify the applicable rules and official calendar.';

export function isValidIsoDate(iso: string): boolean {
  const match = ISO_DATE.exec(iso.trim());
  if (!match) return false;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const utc = new Date(Date.UTC(y, m - 1, d));
  return (
    utc.getUTCFullYear() === y &&
    utc.getUTCMonth() === m - 1 &&
    utc.getUTCDate() === d
  );
}

export function formatDateDisplay(isoDate: string): string {
  const match = ISO_DATE.exec(isoDate.trim());
  if (!match) return isoDate;
  const date = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  );
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateShort(isoDate: string): string {
  const match = ISO_DATE.exec(isoDate.trim());
  if (!match) return isoDate;
  const date = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  );
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** 0=Sun … 6=Sat in UTC calendar. */
export function weekdayUtc(iso: string): Weekday {
  const match = ISO_DATE.exec(iso.trim());
  if (!match) throw new Error(`Invalid ISO date "${iso}"`);
  const date = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  );
  return date.getUTCDay() as Weekday;
}

export function calendarDayDiff(fromIso: string, toIso: string): number {
  const a = ISO_DATE.exec(fromIso.trim());
  const b = ISO_DATE.exec(toIso.trim());
  if (!a || !b) throw new Error('Invalid ISO date');
  const t0 = Date.UTC(Number(a[1]), Number(a[2]) - 1, Number(a[3]));
  const t1 = Date.UTC(Number(b[1]), Number(b[2]) - 1, Number(b[3]));
  return Math.round((t1 - t0) / 86_400_000);
}

export function normalizeHolidays(dates: readonly string[]): string[] {
  const set = new Set<string>();
  for (const raw of dates) {
    const t = raw.trim();
    if (isValidIsoDate(t)) set.add(t);
  }
  return [...set].sort();
}

export function holidaySet(dates: readonly string[]): Set<string> {
  return new Set(normalizeHolidays(dates));
}

export function weekendSet(days: readonly Weekday[]): Set<Weekday> {
  return new Set(days);
}

export function isNonWorkingDay(
  iso: string,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): boolean {
  if (holidays.has(iso)) return true;
  return weekends.has(weekdayUtc(iso));
}

export function isWorkingDay(
  iso: string,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): boolean {
  return !isNonWorkingDay(iso, weekends, holidays);
}

/** Effective steps for include/exclude start (duration N ≥ 0). */
export function effectiveSteps(
  duration: number,
  includeStart: boolean
): number {
  if (duration <= 0) return 0;
  return includeStart ? duration - 1 : duration;
}

export function addDuration(
  iso: string,
  signedAmount: number,
  unit: DurationUnit
): string {
  if (unit === 'days') return addDaysToIsoDate(iso, signedAmount);
  if (unit === 'weeks') return addDaysToIsoDate(iso, signedAmount * 7);
  if (unit === 'months') return addMonthsToIsoDate(iso, signedAmount);
  return addMonthsToIsoDate(iso, signedAmount * 12);
}

export function shiftCalendarDate(
  startIso: string,
  duration: number,
  unit: DurationUnit,
  direction: Direction,
  includeStart: boolean
): string {
  const steps = effectiveSteps(duration, includeStart);
  const signed = direction === 'after' ? steps : -steps;
  return addDuration(startIso, signed, unit);
}

export interface BusinessWalkResult {
  deadline: string;
  breakdown: BreakdownDay[];
}

/**
 * Walk calendar day-by-day counting only working days.
 * Exclude start: begin after/before start; count `duration` working days.
 * Include start: if start is working and duration > 0, count it as day 1.
 */
export function shiftBusinessDays(
  startIso: string,
  duration: number,
  direction: Direction,
  includeStart: boolean,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): BusinessWalkResult {
  const breakdown: BreakdownDay[] = [];
  const step = direction === 'after' ? 1 : -1;
  const weekdayName = (iso: string) =>
    new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      timeZone: 'UTC',
    }).format(
      new Date(
        Date.UTC(
          Number(iso.slice(0, 4)),
          Number(iso.slice(5, 7)) - 1,
          Number(iso.slice(8, 10))
        )
      )
    );

  const pushExcluded = (iso: string) => {
    if (holidays.has(iso)) {
      breakdown.push({
        iso,
        label: `${formatDateShort(iso)}: ${weekdayName(iso)} — holiday (excluded)`,
        kind: 'holiday',
        countIndex: null,
      });
    } else if (weekends.has(weekdayUtc(iso))) {
      breakdown.push({
        iso,
        label: `${formatDateShort(iso)}: ${weekdayName(iso)} — weekend (excluded)`,
        kind: 'weekend',
        countIndex: null,
      });
    } else {
      breakdown.push({
        iso,
        label: `${formatDateShort(iso)}: skipped`,
        kind: 'skipped',
        countIndex: null,
      });
    }
  };

  if (duration <= 0) {
    breakdown.push({
      iso: startIso,
      label: `${formatDateShort(startIso)}: start / zero-duration deadline`,
      kind: 'start',
      countIndex: null,
    });
    return { deadline: startIso, breakdown };
  }

  let counted = 0;
  let cursor = startIso;

  breakdown.push({
    iso: startIso,
    label: `${formatDateShort(startIso)}: start date${
      includeStart ? ' (may count)' : ' (excluded from count)'
    }`,
    kind: 'start',
    countIndex: null,
  });

  if (includeStart) {
    if (isWorkingDay(startIso, weekends, holidays)) {
      counted = 1;
      breakdown[breakdown.length - 1] = {
        iso: startIso,
        label: `${formatDateShort(startIso)}: Business day 1 (start included)`,
        kind: 'counted',
        countIndex: 1,
      };
      if (counted >= duration) {
        return { deadline: startIso, breakdown };
      }
    } else {
      pushExcluded(startIso);
    }
  }

  let walked = 0;
  while (counted < duration && walked < MAX_WALK) {
    walked += 1;
    cursor = addDaysToIsoDate(cursor, step);
    if (isWorkingDay(cursor, weekends, holidays)) {
      counted += 1;
      breakdown.push({
        iso: cursor,
        label: `${formatDateShort(cursor)}: Business day ${counted}`,
        kind: 'counted',
        countIndex: counted,
      });
    } else {
      pushExcluded(cursor);
    }
  }

  if (counted < duration) {
    throw new Error('Could not resolve business-day deadline within range.');
  }

  return { deadline: cursor, breakdown };
}

export function adjustToBusinessDay(
  iso: string,
  adjustment: Adjustment,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): string {
  if (adjustment === 'none') return iso;
  if (isWorkingDay(iso, weekends, holidays)) return iso;
  const step = adjustment === 'next' ? 1 : -1;
  let cursor = iso;
  for (let i = 0; i < MAX_WALK; i += 1) {
    cursor = addDaysToIsoDate(cursor, step);
    if (isWorkingDay(cursor, weekends, holidays)) return cursor;
  }
  throw new Error('Could not adjust to a business day.');
}

/** Business days in (from, to] when to >= from; mirrored when to < from. */
export function countBusinessDaysBetween(
  fromIso: string,
  toIso: string,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): number {
  const diff = calendarDayDiff(fromIso, toIso);
  if (diff === 0) return 0;
  const step = diff > 0 ? 1 : -1;
  const target = Math.abs(diff);
  let count = 0;
  let cursor = fromIso;
  for (let i = 0; i < target; i += 1) {
    cursor = addDaysToIsoDate(cursor, step);
    if (isWorkingDay(cursor, weekends, holidays)) count += 1;
  }
  return count;
}

export function countdownFromToday(
  deadlineIso: string,
  todayIso: string
): {
  days: number;
  weeks: number;
  status: DeadlineStatus;
  warnWithin30: boolean;
  warnWithin7: boolean;
  warnWithin1: boolean;
} {
  const days = calendarDayDiff(todayIso, deadlineIso);
  const status: DeadlineStatus =
    days > 0 ? 'upcoming' : days === 0 ? 'today' : 'passed';
  return {
    days,
    weeks: Math.trunc(days / 7),
    status,
    warnWithin30: days > 0 && days <= 30,
    warnWithin7: days > 0 && days <= 7,
    warnWithin1: days > 0 && days <= 1,
  };
}

function conventionNote(
  includeStart: boolean,
  dayType: DayType,
  unit: DurationUnit
): string {
  const startRule = includeStart
    ? 'Start date is counted as day 1 when it is an eligible day.'
    : 'Start date is excluded from the count (default).';
  if (dayType === 'business') {
    return `${startRule} Only business days are counted; weekends and selected holidays are skipped.`;
  }
  if (unit === 'months' || unit === 'years') {
    return `${startRule} Months/years use calendar month arithmetic with clamp-to-last-valid-day (e.g. Jan 31 + 1 month → Feb 28/29).`;
  }
  return `${startRule} Calendar days include weekends.`;
}

export function computeDeadline(input: {
  startIso: string;
  duration: number;
  unit: DurationUnit;
  dayType: DayType;
  direction: Direction;
  includeStart: boolean;
  weekends: ReadonlySet<Weekday>;
  holidays: ReadonlySet<string>;
  adjustment: Adjustment;
  todayIso?: string;
}): Omit<
  DeadlineResult,
  'calcMode' | 'endDateIso' | 'calendarDays' | 'businessDays' | 'weeksWhole' | 'weeksRemainderDays'
> & {
  calendarDays: number | null;
  businessDays: number | null;
  weeksWhole: number | null;
  weeksRemainderDays: number | null;
} {
  const {
    startIso,
    duration,
    unit,
    dayType,
    direction,
    includeStart,
    weekends,
    holidays,
    adjustment,
  } = input;
  const todayIso = input.todayIso ?? todayIsoLocal();
  const warnings: string[] = [];
  const formulaSteps: string[] = [];
  let breakdown: BreakdownDay[] = [];
  let unadjusted: string;
  let usedBusinessWalk = false;

  if (dayType === 'business') {
    if (unit !== 'days') {
      warnings.push(
        'Business-day mode uses day counts. Week/month/year units are converted to an equivalent day walk only when unit is Days — use Days for business counting.'
      );
    }
    // Business mode always walks in days; duration is number of business days.
    const walk = shiftBusinessDays(
      startIso,
      duration,
      direction,
      includeStart,
      weekends,
      holidays
    );
    unadjusted = walk.deadline;
    breakdown = walk.breakdown;
    usedBusinessWalk = true;
    formulaSteps.push(
      `Count ${duration} business day(s) ${direction} ${formatDateShort(startIso)} (${includeStart ? 'include' : 'exclude'} start).`
    );
  } else {
    unadjusted = shiftCalendarDate(
      startIso,
      duration,
      unit,
      direction,
      includeStart
    );
    formulaSteps.push(
      `${formatDateShort(startIso)} ${direction === 'after' ? '+' : '−'} ${duration} ${unit} (${includeStart ? 'include' : 'exclude'} start) → ${formatDateShort(unadjusted)}.`
    );
    if (unit === 'months' || unit === 'years') {
      formulaSteps.push(
        'Month/year arithmetic clamps to the last valid day of the target month.'
      );
    }
  }

  const adjustedIso = adjustToBusinessDay(
    unadjusted,
    adjustment,
    weekends,
    holidays
  );
  const adjusted = adjustedIso !== unadjusted;
  if (adjusted) {
    formulaSteps.push(
      `Adjustment (${adjustment}): ${formatDateShort(unadjusted)} → ${formatDateShort(adjustedIso)}.`
    );
  }

  const resultIso = adjustedIso;
  const cd = countdownFromToday(resultIso, todayIso);

  if (!usedBusinessWalk) {
    breakdown = [
      {
        iso: startIso,
        label: `Start: ${formatDateDisplay(startIso)}`,
        kind: 'start',
        countIndex: null,
      },
      {
        iso: unadjusted,
        label: `Unadjusted deadline: ${formatDateDisplay(unadjusted)}`,
        kind: 'counted',
        countIndex: null,
      },
    ];
    if (adjusted) {
      breakdown.push({
        iso: resultIso,
        label: `Adjusted deadline: ${formatDateDisplay(resultIso)}`,
        kind: 'counted',
        countIndex: null,
      });
    }
  } else if (adjusted) {
    breakdown.push({
      iso: resultIso,
      label: `Adjusted deadline: ${formatDateDisplay(resultIso)}`,
      kind: 'counted',
      countIndex: null,
    });
  }

  const calSpan = Math.abs(calendarDayDiff(startIso, resultIso));

  return {
    dayType,
    direction,
    includeStart,
    unit,
    durationValue: duration,
    startDateIso: startIso,
    resultDateIso: resultIso,
    resultDateDisplay: formatDateDisplay(resultIso),
    unadjustedDateIso: unadjusted,
    unadjustedDateDisplay: formatDateDisplay(unadjusted),
    adjusted,
    adjustment,
    calendarDays: calSpan,
    businessDays: dayType === 'business' ? duration : null,
    weeksWhole: Math.floor(calSpan / 7),
    weeksRemainderDays: calSpan % 7,
    countdownDays: cd.days,
    countdownWeeks: cd.weeks,
    status: cd.status,
    warnWithin30: cd.warnWithin30,
    warnWithin7: cd.warnWithin7,
    warnWithin1: cd.warnWithin1,
    breakdown,
    conventionNote: conventionNote(includeStart, dayType, unit),
    explanation: `Deadline: ${formatDateDisplay(resultIso)}.`,
    formulaSteps,
    warnings,
    legalNotice: LEGAL_NOTICE,
  };
}

/** Reverse: given deadline, find start so that start → deadline matches rules. */
export function findStartDate(input: {
  deadlineIso: string;
  duration: number;
  unit: DurationUnit;
  dayType: DayType;
  direction: Direction;
  includeStart: boolean;
  weekends: ReadonlySet<Weekday>;
  holidays: ReadonlySet<string>;
  todayIso?: string;
}): ReturnType<typeof computeDeadline> {
  // Deadline is "after" start ⇒ start is before deadline by the same rules.
  // Flip direction for the reverse walk from the deadline.
  const reverseDir: Direction =
    input.direction === 'after' ? 'before' : 'after';
  return computeDeadline({
    startIso: input.deadlineIso,
    duration: input.duration,
    unit: input.unit,
    dayType: input.dayType,
    direction: reverseDir,
    includeStart: input.includeStart,
    weekends: input.weekends,
    holidays: input.holidays,
    adjustment: 'none',
    todayIso: input.todayIso,
  });
}

export function computeDaysBetween(input: {
  startIso: string;
  endIso: string;
  weekends: ReadonlySet<Weekday>;
  holidays: ReadonlySet<string>;
  todayIso?: string;
}): DeadlineResult {
  const { startIso, endIso, weekends, holidays } = input;
  const todayIso = input.todayIso ?? todayIsoLocal();
  const cal = calendarDayDiff(startIso, endIso);
  const absCal = Math.abs(cal);
  const biz = countBusinessDaysBetween(startIso, endIso, weekends, holidays);
  const cd = countdownFromToday(endIso, todayIso);
  const weeksWhole = Math.floor(absCal / 7);
  const weeksRemainderDays = absCal % 7;

  return {
    calcMode: 'daysBetween',
    dayType: 'calendar',
    direction: cal >= 0 ? 'after' : 'before',
    includeStart: false,
    unit: 'days',
    durationValue: absCal,
    startDateIso: startIso,
    endDateIso: endIso,
    resultDateIso: endIso,
    resultDateDisplay: formatDateDisplay(endIso),
    unadjustedDateIso: endIso,
    unadjustedDateDisplay: formatDateDisplay(endIso),
    adjusted: false,
    adjustment: 'none',
    calendarDays: absCal,
    businessDays: biz,
    weeksWhole,
    weeksRemainderDays,
    countdownDays: cd.days,
    countdownWeeks: cd.weeks,
    status: cd.status,
    warnWithin30: cd.warnWithin30,
    warnWithin7: cd.warnWithin7,
    warnWithin1: cd.warnWithin1,
    breakdown: [
      {
        iso: startIso,
        label: `Start: ${formatDateDisplay(startIso)}`,
        kind: 'start',
        countIndex: null,
      },
      {
        iso: endIso,
        label: `End: ${formatDateDisplay(endIso)}`,
        kind: 'counted',
        countIndex: null,
      },
    ],
    conventionNote:
      'Calendar difference is |end − start| in date-only days. Business days count eligible working days in (start, end].',
    explanation: `${absCal} calendar day(s); ${biz} business day(s); ${weeksWhole} week(s) + ${weeksRemainderDays} day(s).`,
    formulaSteps: [
      `Calendar days: |${formatDateShort(endIso)} − ${formatDateShort(startIso)}| = ${absCal}.`,
      `Business days in (start, end]: ${biz}.`,
    ],
    warnings: [],
    legalNotice: LEGAL_NOTICE,
  };
}

export function buildDeadlineResult(
  mode: DeadlineInput['calcMode'],
  partial: ReturnType<typeof computeDeadline>,
  endDateIso: string | null = null
): DeadlineResult {
  return {
    calcMode: mode,
    endDateIso,
    ...partial,
  };
}

export function formatResultSummary(
  result: DeadlineResult,
  pageUrl: string
): string {
  const lines = [
    'Deadline Calculator — Omega Calculators',
    '',
    `Mode: ${result.calcMode}`,
    `Start date: ${formatDateDisplay(result.startDateIso)}`,
  ];
  if (result.calcMode === 'daysBetween' && result.endDateIso) {
    lines.push(`End date: ${formatDateDisplay(result.endDateIso)}`);
    lines.push(`Calendar days: ${result.calendarDays}`);
    lines.push(`Business days: ${result.businessDays}`);
  } else {
    lines.push(
      `Duration: ${result.durationValue} ${result.dayType === 'business' ? 'business days' : result.unit}`
    );
    lines.push(`Direction: ${result.direction}`);
    lines.push(`Include start date: ${result.includeStart ? 'Yes' : 'No'}`);
    lines.push('');
    lines.push(
      result.calcMode === 'findStart'
        ? `Calculated start date:\n${result.resultDateDisplay}`
        : `Calculated deadline:\n${result.resultDateDisplay}`
    );
    if (result.adjusted) {
      lines.push(
        `Unadjusted: ${result.unadjustedDateDisplay}`,
        `Adjustment: ${result.adjustment}`
      );
    }
  }
  if (result.status) {
    lines.push(`Status: ${result.status}`);
  }
  lines.push('', result.conventionNote, '', result.legalNotice, '', pageUrl);
  return lines.join('\n');
}

export function defaultWeekends(): Weekday[] {
  return [...DEFAULT_WEEKEND];
}

export { addDaysToIsoDate, addMonthsToIsoDate, MAX_DAY_SPAN };
