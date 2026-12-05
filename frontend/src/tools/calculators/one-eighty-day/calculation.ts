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
  type DayOfWeek,
  type OneEightyDayResult,
  type TimeUnit,
} from './types';

export { addCalendarDays, diffCalendarDays, formatLongDate, parseIsoDate };

/** Inclusive end span of N counted days ⇒ exclusive offset N−1. */
export function offsetMagnitudeDays(
  amount: number,
  includeEndDate: boolean
): number {
  return includeEndDate ? amount - 1 : amount;
}

export function applyDuration(
  iso: string,
  amount: number,
  unit: TimeUnit,
  includeEndDate: boolean,
  sign: 1 | -1
): { resultIso: string; appliedDayOffset: number | null } {
  if (unit === 'days') {
    const mag = offsetMagnitudeDays(amount, includeEndDate);
    const offset = sign * mag;
    return {
      resultIso: addCalendarDays(iso, offset),
      appliedDayOffset: offset,
    };
  }
  if (unit === 'weeks') {
    const dayAmount = amount * 7;
    const mag = offsetMagnitudeDays(dayAmount, includeEndDate);
    const offset = sign * mag;
    return {
      resultIso: addCalendarDays(iso, offset),
      appliedDayOffset: offset,
    };
  }
  let next =
    unit === 'months'
      ? addMonths(iso, sign * amount)
      : addYears(iso, sign * amount);
  if (includeEndDate) {
    next = addCalendarDays(next, sign * -1);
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
  const exclusiveDays = getExclusiveDays(fromIso, toIso);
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

export function calculateOneEightyDay(args: {
  amount: number;
  unit: TimeUnit;
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  lastEdited: 'from' | 'to' | 'amount';
  workingDays: readonly DayOfWeek[];
  excludeWeekends: boolean;
  excludeHolidays: boolean;
  holidays: readonly string[];
  customExcludedDates: readonly string[];
}): OneEightyDayResult {
  const direction =
    args.lastEdited === 'to' && parseIsoDate(args.toDate)
      ? 'reverse'
      : 'forward';

  let startDate: string;
  let endDate: string;
  let appliedDayOffset: number | null;
  let calculationMode: OneEightyDayResult['calculationMode'];

  if (direction === 'forward') {
    if (!parseIsoDate(args.fromDate)) throw new Error('Invalid from date');
    const applied = applyDuration(
      args.fromDate,
      args.amount,
      args.unit,
      args.includeEndDate,
      1
    );
    startDate = args.fromDate;
    endDate = applied.resultIso;
    appliedDayOffset = applied.appliedDayOffset;
    calculationMode = 'forward';
  } else {
    if (!parseIsoDate(args.toDate)) throw new Error('Invalid to date');
    const applied = applyDuration(
      args.toDate,
      args.amount,
      args.unit,
      args.includeEndDate,
      -1
    );
    startDate = applied.resultIso;
    endDate = args.toDate;
    appliedDayOffset = applied.appliedDayOffset;
    calculationMode = 'reverse';
  }

  const stats = spanStats(
    startDate,
    endDate,
    args.includeEndDate,
    args.workingDays,
    args.excludeWeekends,
    args.excludeHolidays,
    args.holidays,
    args.customExcludedDates
  );

  const resultDate = direction === 'forward' ? endDate : startDate;

  return {
    startDate,
    endDate,
    amount: args.amount,
    unit: args.unit,
    includeEndDate: args.includeEndDate,
    calculationMode,
    resultDate,
    resultLong: formatLongDate(resultDate),
    appliedDayOffset,
    ...stats,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Pure date-difference between two dates (no duration apply). */
export function calculateDateDifference(args: {
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  unit: TimeUnit;
  amount: number;
  workingDays: readonly DayOfWeek[];
  excludeWeekends: boolean;
  excludeHolidays: boolean;
  holidays: readonly string[];
  customExcludedDates: readonly string[];
}): OneEightyDayResult {
  if (!parseIsoDate(args.fromDate) || !parseIsoDate(args.toDate)) {
    throw new Error('Invalid dates');
  }
  const stats = spanStats(
    args.fromDate,
    args.toDate,
    args.includeEndDate,
    args.workingDays,
    args.excludeWeekends,
    args.excludeHolidays,
    args.holidays,
    args.customExcludedDates
  );
  return {
    startDate: args.fromDate,
    endDate: args.toDate,
    amount: args.amount,
    unit: args.unit,
    includeEndDate: args.includeEndDate,
    calculationMode: 'date-difference',
    resultDate: args.toDate,
    resultLong: formatLongDate(args.toDate),
    appliedDayOffset: null,
    ...stats,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: OneEightyDayResult,
  pageUrl: string
): string {
  return [
    '180 Day Calculator — Omega Calculators',
    '',
    `${result.amount} ${result.unit} (${result.includeEndDate ? 'include end' : 'exclude end'})`,
    `Mode: ${result.calculationMode}`,
    `From: ${result.startDate}`,
    `To: ${result.endDate}`,
    `Result: ${result.resultLong} (${result.resultDate})`,
    `Calendar days: ${result.totalCalendarDays}`,
    `Working days: ${result.workingDaysCount}`,
    `Holiday exclusions: ${result.holidayDays}`,
    `Custom exclusions: ${result.customExcludedDays}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
