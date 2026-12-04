import {
  addMonths,
  addYears,
} from '@/tools/calculators/calendar/calculation';
import {
  addCalendarDays,
  diffCalendarDays,
  formatLongDate,
  parseIsoDate,
} from '@/tools/calculators/hundred-day/dates';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type FortyFiveDayResult,
  type TimeUnit,
} from './types';

export { addCalendarDays, diffCalendarDays, formatLongDate, parseIsoDate };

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

function spanDays(
  fromIso: string,
  toIso: string,
  includeEndDate: boolean
): { exclusiveDays: number; inclusiveDays: number; totalCalendarDays: number } {
  const exclusiveDays = Math.abs(diffCalendarDays(fromIso, toIso));
  const inclusiveDays = exclusiveDays + 1;
  return {
    exclusiveDays,
    inclusiveDays,
    totalCalendarDays: includeEndDate ? inclusiveDays : exclusiveDays,
  };
}

function matchesDuration(
  totalCalendarDays: number,
  amount: number,
  unit: TimeUnit
): boolean | null {
  if (unit !== 'days') return null;
  return totalCalendarDays === amount;
}

export function calculateFortyFiveDay(args: {
  amount: number;
  unit: TimeUnit;
  fromDate: string;
  toDate: string;
  includeEndDate: boolean;
  mode: 'forward' | 'reverse' | 'difference';
}): FortyFiveDayResult {
  if (args.mode === 'difference') {
    if (!parseIsoDate(args.fromDate) || !parseIsoDate(args.toDate)) {
      throw new Error('Invalid dates');
    }
    const span = spanDays(
      args.fromDate,
      args.toDate,
      args.includeEndDate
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
      resultHeadline: `${span.totalCalendarDays} calendar day${span.totalCalendarDays === 1 ? '' : 's'} between ${formatLongDate(args.fromDate)} and ${formatLongDate(args.toDate)}`,
      appliedDayOffset: null,
      ...span,
      matchesSelectedDuration: matchesDuration(
        span.totalCalendarDays,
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
      args.includeEndDate,
      1
    );
    const span = spanDays(
      args.fromDate,
      applied.resultIso,
      args.includeEndDate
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
      ...span,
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
  const span = spanDays(applied.resultIso, args.toDate, args.includeEndDate);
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
    ...span,
    matchesSelectedDuration: true,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: FortyFiveDayResult,
  pageUrl: string
): string {
  const matchLine =
    result.matchesSelectedDuration == null
      ? null
      : result.matchesSelectedDuration
        ? `Span matches selected ${result.amount} ${result.unit}.`
        : `Span does not match selected ${result.amount} ${result.unit}.`;
  return [
    '45 Day Calculator — Omega Calculators',
    '',
    result.resultHeadline,
    `Result: ${result.resultLong} (${result.resultDate})`,
    `From: ${result.startDate}`,
    `To: ${result.endDate}`,
    `Mode: ${result.calculationMode}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Calendar days: ${result.totalCalendarDays}`,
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
