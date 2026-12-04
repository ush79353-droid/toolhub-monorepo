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
  type OneTwentyDayResult,
  type TimeUnit,
} from './types';

export { addCalendarDays, diffCalendarDays, formatLongDate, parseIsoDate };

export function offsetMagnitudeDays(
  amount: number,
  includeStartDate: boolean
): number {
  return includeStartDate ? amount - 1 : amount;
}

/** Apply duration forward (+) or reverse (−1). */
export function applyDuration(
  iso: string,
  amount: number,
  unit: TimeUnit,
  includeStartDate: boolean,
  sign: 1 | -1
): { resultIso: string; appliedDayOffset: number | null } {
  if (unit === 'days') {
    const mag = offsetMagnitudeDays(amount, includeStartDate);
    const offset = sign * mag;
    return {
      resultIso: addCalendarDays(iso, offset),
      appliedDayOffset: offset,
    };
  }
  if (unit === 'weeks') {
    const dayAmount = amount * 7;
    const mag = offsetMagnitudeDays(dayAmount, includeStartDate);
    const offset = sign * mag;
    return {
      resultIso: addCalendarDays(iso, offset),
      appliedDayOffset: offset,
    };
  }
  // months / years: calendar add, then inclusive −1 day
  let next =
    unit === 'months'
      ? addMonths(iso, sign * amount)
      : addYears(iso, sign * amount);
  if (includeStartDate) {
    next = addCalendarDays(next, sign * -1);
  }
  return { resultIso: next, appliedDayOffset: null };
}

export function calculateOneTwentyDay(args: {
  amount: number;
  unit: TimeUnit;
  fromDate: string;
  toDate: string;
  includeStartDate: boolean;
  lastEdited: 'from' | 'to';
}): OneTwentyDayResult {
  const direction =
    args.lastEdited === 'to' && parseIsoDate(args.toDate)
      ? 'reverse'
      : 'forward';

  if (direction === 'forward') {
    if (!parseIsoDate(args.fromDate)) throw new Error('Invalid from date');
    const { resultIso, appliedDayOffset } = applyDuration(
      args.fromDate,
      args.amount,
      args.unit,
      args.includeStartDate,
      1
    );
    return {
      startDate: args.fromDate,
      endDate: resultIso,
      amount: args.amount,
      unit: args.unit,
      includeStartDate: args.includeStartDate,
      calculationDirection: 'forward',
      resultDate: resultIso,
      resultLong: formatLongDate(resultIso),
      appliedDayOffset,
      calendarDaysBetweenExclusive: diffCalendarDays(args.fromDate, resultIso),
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (!parseIsoDate(args.toDate)) throw new Error('Invalid to date');
  const { resultIso, appliedDayOffset } = applyDuration(
    args.toDate,
    args.amount,
    args.unit,
    args.includeStartDate,
    -1
  );
  return {
    startDate: resultIso,
    endDate: args.toDate,
    amount: args.amount,
    unit: args.unit,
    includeStartDate: args.includeStartDate,
    calculationDirection: 'reverse',
    resultDate: resultIso,
    resultLong: formatLongDate(resultIso),
    appliedDayOffset,
    calendarDaysBetweenExclusive: diffCalendarDays(resultIso, args.toDate),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: OneTwentyDayResult,
  pageUrl: string
): string {
  return [
    '120 Day Calculator — Omega Calculators',
    '',
    `${result.amount} ${result.unit} (${result.includeStartDate ? 'inclusive' : 'exclusive'})`,
    `Direction: ${result.calculationDirection}`,
    `From: ${result.startDate}`,
    `To: ${result.endDate}`,
    `Result: ${result.resultLong} (${result.resultDate})`,
    `Exclusive calendar days between: ${result.calendarDaysBetweenExclusive}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
