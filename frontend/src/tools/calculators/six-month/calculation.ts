import {
  addMonths,
  addYears,
} from '@/tools/calculators/calendar/calculation';
import {
  getCalendarMonths,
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
  type SixMonthResult,
  type TimeUnit,
} from './types';

export { addCalendarDays, diffCalendarDays, formatLongDate, parseIsoDate };
export { addMonths };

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
  const age = getCalendarMonths(fromIso, toIso);
  return {
    exclusiveDays,
    inclusiveDays,
    totalCalendarDays,
    calendarMonths: age.years * 12 + age.months,
    remainingDays: age.days,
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
  fromIso: string,
  toIso: string,
  amount: number,
  unit: TimeUnit,
  includeEndDate: boolean
): boolean | null {
  try {
    const expected = applyDuration(
      fromIso,
      amount,
      unit,
      includeEndDate,
      1
    ).resultIso;
    return expected === toIso;
  } catch {
    return null;
  }
}

export function calculateSixMonth(args: {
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
}): SixMonthResult {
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
      resultHeadline: `${stats.calendarMonths} month${stats.calendarMonths === 1 ? '' : 's'}${stats.remainingDays ? ` + ${stats.remainingDays} day${stats.remainingDays === 1 ? '' : 's'}` : ''} between ${formatLongDate(args.fromDate)} and ${formatLongDate(args.toDate)}`,
      appliedDayOffset: null,
      ...stats,
      matchesSelectedDuration: matchesDuration(
        args.fromDate,
        args.toDate,
        args.amount,
        args.unit,
        args.includeEndDate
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
      args.includeEndDate,
      1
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
    return {
      startDate: args.fromDate,
      endDate: applied.resultIso,
      amount: args.amount,
      unit: args.unit,
      includeEndDate: args.includeEndDate,
      calculationMode: 'forward',
      resultDate: applied.resultIso,
      resultLong: formatLongDate(applied.resultIso),
      resultHeadline: `${args.amount} ${args.unit} after ${formatLongDate(args.fromDate)}`,
      appliedDayOffset: applied.appliedDayOffset,
      ...stats,
      matchesSelectedDuration: true,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (!parseIsoDate(args.toDate)) throw new Error('Invalid to date');
  const applied = applyDuration(
    args.toDate,
    args.amount,
    args.unit,
    args.includeEndDate,
    -1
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
    resultHeadline: `${args.amount} ${args.unit} before ${formatLongDate(args.toDate)}`,
    appliedDayOffset: applied.appliedDayOffset,
    ...stats,
    matchesSelectedDuration: true,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SixMonthResult,
  pageUrl: string
): string {
  const matchLine =
    result.matchesSelectedDuration == null
      ? null
      : result.matchesSelectedDuration
        ? `Span matches selected ${result.amount} ${result.unit}.`
        : `Span does not match selected ${result.amount} ${result.unit}.`;
  return [
    '6 Month Calculator — Omega Calculators',
    '',
    result.resultHeadline,
    `Result: ${result.resultLong} (${result.resultDate})`,
    `From: ${result.startDate}`,
    `To: ${result.endDate}`,
    `Mode: ${result.calculationMode}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Calendar months: ${result.calendarMonths} (+${result.remainingDays}d)`,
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
