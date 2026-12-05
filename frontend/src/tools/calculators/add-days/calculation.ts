import {
  addMonths,
  addYears,
} from '@/tools/calculators/calendar/calculation';
import {
  getCustomExcludedDays,
  getDateRange,
  getExclusiveDays,
  getHolidayDays,
  getWeekendDays,
  getWorkingDays,
} from '@/tools/calculators/day-counter/calculation';
import {
  addCalendarDays,
  diffCalendarDays,
  formatLongDate,
  parseIsoDate,
} from '@/tools/calculators/hundred-day/dates';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type AddDaysResult,
  type DayOfWeek,
  type TimeUnit,
} from './types';

export { addCalendarDays, diffCalendarDays, formatLongDate, parseIsoDate };

/**
 * Signed day offset. Zero stays put. Inclusive uses |N|−1 with the same sign
 * (N=1 inclusive → offset 0). Never approximates months as fixed days.
 */
export function signedDayOffset(
  amount: number,
  includeEndDate: boolean
): number {
  if (amount === 0) return 0;
  const sign = amount < 0 ? -1 : 1;
  const mag = Math.abs(amount);
  const adjusted = includeEndDate ? mag - 1 : mag;
  return sign * adjusted;
}

export function applyDuration(
  iso: string,
  amount: number,
  unit: TimeUnit,
  includeEndDate: boolean
): { resultIso: string; appliedDayOffset: number | null } {
  if (unit === 'days') {
    const offset = signedDayOffset(amount, includeEndDate);
    return {
      resultIso: addCalendarDays(iso, offset),
      appliedDayOffset: offset,
    };
  }
  if (unit === 'weeks') {
    const offset = signedDayOffset(amount * 7, includeEndDate);
    return {
      resultIso: addCalendarDays(iso, offset),
      appliedDayOffset: offset,
    };
  }
  if (amount === 0) {
    return { resultIso: iso, appliedDayOffset: null };
  }
  const sign = amount < 0 ? -1 : 1;
  let next =
    unit === 'months'
      ? addMonths(iso, amount)
      : addYears(iso, amount);
  if (includeEndDate) {
    next = addCalendarDays(next, -sign);
  }
  return { resultIso: next, appliedDayOffset: null };
}

function spanStats(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean,
  workingDays: readonly DayOfWeek[],
  excludeWeekends: boolean,
  excludeHolidays: boolean,
  holidays: readonly string[],
  customExcludedDates: readonly string[]
) {
  const exclusiveDays = Math.abs(getExclusiveDays(fromIso, toIso));
  const inclusiveDays = exclusiveDays + 1;
  const totalCalendarDays = includeEndDate ? inclusiveDays : exclusiveDays;
  const earlier =
    diffCalendarDays(fromIso, toIso) >= 0 ? fromIso : toIso;
  const later =
    diffCalendarDays(fromIso, toIso) >= 0 ? toIso : fromIso;
  const dates = getDateRange(earlier, later, includeEndDate);
  return {
    exclusiveDays,
    inclusiveDays,
    totalCalendarDays,
    workingDaysCount: getWorkingDays(
      dates,
      workingDays,
      excludeWeekends,
      holidays,
      excludeHolidays,
      customExcludedDates
    ),
    weekendDays: getWeekendDays(dates, workingDays, excludeWeekends),
    holidayDays: getHolidayDays(
      dates,
      workingDays,
      excludeWeekends,
      holidays,
      excludeHolidays
    ),
    customExcludedDays: getCustomExcludedDays(
      dates,
      workingDays,
      excludeWeekends,
      holidays,
      excludeHolidays,
      customExcludedDates
    ),
  };
}

function matchesDuration(
  totalCalendarDays: number,
  amount: number,
  unit: TimeUnit
): boolean | null {
  if (unit !== 'days') return null;
  return totalCalendarDays === Math.abs(amount);
}

function durationLabel(amount: number, unit: TimeUnit): string {
  const abs = Math.abs(amount);
  const unitLabel = abs === 1 ? unit.replace(/s$/, '') : unit;
  if (amount < 0) return `${abs} ${unitLabel} earlier`;
  if (amount === 0) return `0 ${unit}`;
  return `${amount} ${unitLabel}`;
}

export function calculateAddDays(args: {
  amount: number;
  unit: TimeUnit;
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  mode: 'forward' | 'reverse' | 'difference';
  workingDays: readonly DayOfWeek[];
  excludeWeekends: boolean;
  excludeHolidays: boolean;
  holidays: readonly string[];
  customExcludedDates: readonly string[];
}): AddDaysResult {
  const work = {
    workingDays: args.workingDays,
    excludeWeekends: args.excludeWeekends,
    excludeHolidays: args.excludeHolidays,
    holidays: args.holidays,
    customExcludedDates: args.customExcludedDates,
  };

  if (args.mode === 'difference') {
    if (!parseIsoDate(args.fromDate) || !parseIsoDate(args.toDate)) {
      throw new Error('Invalid dates');
    }
    const stats = spanStats(
      args.fromDate,
      args.toDate,
      args.includeEndDate,
      work.workingDays,
      work.excludeWeekends,
      work.excludeHolidays,
      work.holidays,
      work.customExcludedDates
    );
    return {
      startDate: args.fromDate,
      endDate: args.toDate,
      amount: args.amount,
      unit: args.unit,
      includeEndDate: args.includeEndDate,
      calculationMode: 'difference',
      resultDate: args.toDate,
      resultLong: formatLongDate(args.toDate),
      resultHeadline: `${stats.totalCalendarDays} calendar day${stats.totalCalendarDays === 1 ? '' : 's'} between ${formatLongDate(args.fromDate)} and ${formatLongDate(args.toDate)}`,
      appliedDayOffset: null,
      ...stats,
      matchesSelectedDuration: matchesDuration(
        stats.totalCalendarDays,
        args.amount,
        args.unit
      ),
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (args.mode === 'forward') {
    if (!parseIsoDate(args.fromDate)) throw new Error('Invalid from date');
    const applied = applyDuration(
      args.fromDate,
      args.amount,
      args.unit,
      args.includeEndDate
    );
    const stats = spanStats(
      args.fromDate,
      applied.resultIso,
      args.includeEndDate,
      work.workingDays,
      work.excludeWeekends,
      work.excludeHolidays,
      work.holidays,
      work.customExcludedDates
    );
    const label = durationLabel(args.amount, args.unit);
    const headline =
      args.amount < 0
        ? `${formatLongDate(args.fromDate)} − ${Math.abs(args.amount)} ${args.unit}`
        : `${formatLongDate(args.fromDate)} + ${label}`;
    return {
      startDate: args.fromDate,
      endDate: applied.resultIso,
      amount: args.amount,
      unit: args.unit,
      includeEndDate: args.includeEndDate,
      calculationMode: 'forward',
      resultDate: applied.resultIso,
      resultLong: formatLongDate(applied.resultIso),
      resultHeadline: headline,
      appliedDayOffset: applied.appliedDayOffset,
      ...stats,
      matchesSelectedDuration: true,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (!parseIsoDate(args.toDate)) throw new Error('Invalid to date');
  // Reverse: undo the signed duration from To to find From.
  const applied = applyDuration(
    args.toDate,
    -args.amount,
    args.unit,
    args.includeEndDate
  );
  const stats = spanStats(
    applied.resultIso,
    args.toDate,
    args.includeEndDate,
    work.workingDays,
    work.excludeWeekends,
    work.excludeHolidays,
    work.holidays,
    work.customExcludedDates
  );
  return {
    startDate: applied.resultIso,
    endDate: args.toDate,
    amount: args.amount,
    unit: args.unit,
    includeEndDate: args.includeEndDate,
    calculationMode: 'reverse',
    resultDate: applied.resultIso,
    resultLong: formatLongDate(applied.resultIso),
    resultHeadline: `${durationLabel(args.amount, args.unit)} before ${formatLongDate(args.toDate)}`,
    appliedDayOffset: applied.appliedDayOffset,
    ...stats,
    matchesSelectedDuration: true,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AddDaysResult,
  pageUrl: string
): string {
  const matchLine =
    result.matchesSelectedDuration == null
      ? null
      : result.matchesSelectedDuration
        ? `Span matches selected ${result.amount} ${result.unit}.`
        : `Span does not match selected ${result.amount} ${result.unit}.`;
  return [
    'Add Days Calculator — Omega Calculators',
    '',
    result.resultHeadline,
    `Result: ${result.resultLong} (${result.resultDate})`,
    `From: ${result.startDate}`,
    `To: ${result.endDate}`,
    `Mode: ${result.calculationMode}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Calendar days: ${result.totalCalendarDays}`,
    `Working days: ${result.workingDaysCount}`,
    matchLine,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ]
    .filter((line) => line != null)
    .join('\n');
}
