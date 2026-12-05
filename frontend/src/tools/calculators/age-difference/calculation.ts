import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalHours,
  calculateTotalMinutes,
  calculateTotalSeconds,
  calculateTotalWeeks,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  isValidDate,
} from '../age/calculation';
import type {
  AgeDifferenceInput,
  AgeDifferenceMethod,
  AgeDifferenceResult,
  CalendarDifference,
  DifferencePrecision,
  PersonKey,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const DURATION_DAYS_PER_MONTH = 30;

export function formatAgeDifference(diff: CalendarDifference): string {
  return formatExactAge(diff);
}

export function identifyOlderPerson(
  cmp: number
): { older: PersonKey; younger: PersonKey } {
  if (cmp === 0) return { older: 'same', younger: 'same' };
  if (cmp > 0) return { older: 'person1', younger: 'person2' };
  return { older: 'person2', younger: 'person1' };
}

/** Absolute calendar difference between two ISO dates (earlier → later). */
export function calculateCalendarDifference(
  aIso: string,
  bIso: string
): {
  difference: CalendarDifference;
  older: PersonKey;
  younger: PersonKey;
  earlier: string;
  later: string;
} {
  const cmp = compareCalendarDates(aIso, bIso);
  if (cmp === 0) {
    return {
      difference: { years: 0, months: 0, days: 0 },
      older: 'same',
      younger: 'same',
      earlier: aIso,
      later: bIso,
    };
  }
  // cmp < 0 ⇒ person1 date earlier ⇒ person1 older.
  const earlier = cmp < 0 ? aIso : bIso;
  const later = cmp < 0 ? bIso : aIso;
  const older: PersonKey = cmp < 0 ? 'person1' : 'person2';
  const younger: PersonKey = cmp < 0 ? 'person2' : 'person1';
  return {
    difference: calculateExactAge(earlier, later),
    older,
    younger,
    earlier,
    later,
  };
}

export function calculateDifferenceFromBirthYears(
  year1: number,
  year2: number
): {
  difference: CalendarDifference;
  older: PersonKey;
  younger: PersonKey;
} {
  const years = Math.abs(year1 - year2);
  // Earlier birth year ⇒ older person.
  const who =
    year1 === year2
      ? identifyOlderPerson(0)
      : year1 < year2
        ? identifyOlderPerson(1)
        : identifyOlderPerson(-1);
  return {
    difference: { years, months: 0, days: 0 },
    older: who.older,
    younger: who.younger,
  };
}

export function calculateDifferenceFromAges(
  a: CalendarDifference,
  b: CalendarDifference
): {
  difference: CalendarDifference;
  older: PersonKey;
  younger: PersonKey;
  precision: DifferencePrecision;
  isExact: boolean;
} {
  const precision = precisionOf(a, b);
  const aRank = durationRank(a);
  const bRank = durationRank(b);
  if (aRank === bRank) {
    return {
      difference: { years: 0, months: 0, days: 0 },
      older: 'same',
      younger: 'same',
      precision,
      // Whole-year ages alone are exact at year precision; not chronological DOB-exact.
      isExact: false,
    };
  }
  const olderIs1 = aRank > bRank;
  const hi = olderIs1 ? a : b;
  const lo = olderIs1 ? b : a;
  return {
    difference: subtractDurations(hi, lo),
    older: olderIs1 ? 'person1' : 'person2',
    younger: olderIs1 ? 'person2' : 'person1',
    precision,
    isExact: false,
  };
}

function precisionOf(
  a: CalendarDifference,
  b: CalendarDifference
): DifferencePrecision {
  if (a.days !== 0 || b.days !== 0) return 'day';
  if (a.months !== 0 || b.months !== 0) return 'month';
  return 'year';
}

function durationRank(d: CalendarDifference): number {
  return d.years * 12 * DURATION_DAYS_PER_MONTH + d.months * DURATION_DAYS_PER_MONTH + d.days;
}

function subtractDurations(
  hi: CalendarDifference,
  lo: CalendarDifference
): CalendarDifference {
  let years = hi.years - lo.years;
  let months = hi.months - lo.months;
  let days = hi.days - lo.days;
  if (days < 0) {
    months -= 1;
    days += DURATION_DAYS_PER_MONTH;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export function calculateTotalMonths(diff: CalendarDifference): number {
  return diff.years * 12 + diff.months;
}

function personLabel(key: PersonKey): string {
  if (key === 'same') return 'Neither (same age)';
  return key === 'person1' ? 'Person 1' : 'Person 2';
}

export function calculateAgeDifference(
  input: {
    method: AgeDifferenceMethod;
    age1?: CalendarDifference;
    age2?: CalendarDifference;
    birthDate1?: string;
    birthDate2?: string;
    birthYear1?: number;
    birthYear2?: number;
  }
): AgeDifferenceResult {
  if (input.method === 'birth-year') {
    const y1 = input.birthYear1!;
    const y2 = input.birthYear2!;
    const { difference, older, younger } = calculateDifferenceFromBirthYears(y1, y2);
    return buildResult({
      difference,
      older,
      younger,
      isExact: false,
      precision: 'year',
      method: 'birth-year',
      person1Summary: `Born ${y1}`,
      person2Summary: `Born ${y2}`,
      totalsFromDates: null,
      explanation:
        older === 'same'
          ? 'Same birth year — approximate year gap is 0. Exact months/days need birth dates.'
          : `${personLabel(older)} was born in an earlier year than ${personLabel(younger)} by ${difference.years} year${difference.years === 1 ? '' : 's'} (approximate; months/days unknown).`,
    });
  }

  if (input.method === 'date-of-birth') {
    const d1 = input.birthDate1!;
    const d2 = input.birthDate2!;
    const { difference, older, younger, earlier, later } =
      calculateCalendarDifference(d1, d2);
    const totalDays = calculateTotalDays(earlier, later, false);
    const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
    return buildResult({
      difference,
      older,
      younger,
      isExact: true,
      precision: 'exact',
      method: 'date-of-birth',
      person1Summary: formatLongDate(d1),
      person2Summary: formatLongDate(d2),
      totalsFromDates: {
        totalDays,
        totalWeeks: weeks,
        weekRemainderDays: remainderDays,
        totalHours: calculateTotalHours(totalDays),
        totalMinutes: calculateTotalMinutes(totalDays),
        totalSeconds: calculateTotalSeconds(totalDays),
      },
      explanation:
        older === 'same'
          ? 'Both people share the same date of birth — age difference is zero.'
          : `${personLabel(older)} is older than ${personLabel(younger)} by ${formatAgeDifference(difference)}. Calculated from the calendar interval between the birth dates.`,
    });
  }

  // age method
  const a = input.age1!;
  const b = input.age2!;
  const { difference, older, younger, precision, isExact } =
    calculateDifferenceFromAges(a, b);
  return buildResult({
    difference,
    older,
    younger,
    isExact,
    precision,
    method: 'age',
    person1Summary: formatAgeDifference(a),
    person2Summary: formatAgeDifference(b),
    totalsFromDates: null,
    explanation:
      older === 'same'
        ? 'Entered ages are equal — difference is zero (to the precision of the inputs).'
        : `${personLabel(older)} is older than ${personLabel(younger)} by ${formatAgeDifference(difference)} (based on entered ages${precision === 'year' ? '; months/days not claimed' : precision === 'month' ? '; days use a 30-day month borrow when needed' : '; duration day-borrow uses 30-day months'}).`,
  });
}

function buildResult(args: {
  difference: CalendarDifference;
  older: PersonKey;
  younger: PersonKey;
  isExact: boolean;
  precision: DifferencePrecision;
  method: AgeDifferenceMethod;
  person1Summary: string;
  person2Summary: string;
  totalsFromDates: {
    totalDays: number;
    totalWeeks: number;
    weekRemainderDays: number;
    totalHours: number;
    totalMinutes: number;
    totalSeconds: number;
  } | null;
  explanation: string;
}): AgeDifferenceResult {
  const totalMonths = calculateTotalMonths(args.difference);
  return {
    difference: args.difference,
    totalMonths,
    totalDays: args.totalsFromDates?.totalDays ?? null,
    totalWeeks: args.totalsFromDates?.totalWeeks ?? null,
    weekRemainderDays: args.totalsFromDates?.weekRemainderDays ?? null,
    totalHours: args.totalsFromDates?.totalHours ?? null,
    totalMinutes: args.totalsFromDates?.totalMinutes ?? null,
    totalSeconds: args.totalsFromDates?.totalSeconds ?? null,
    olderPerson: args.older,
    youngerPerson: args.younger,
    isExact: args.isExact,
    precision: args.precision,
    primaryLabel: formatAgeDifference(args.difference),
    explanation: args.explanation,
    method: args.method,
    person1Summary: args.person1Summary,
    person2Summary: args.person2Summary,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeDifferenceResult,
  pageUrl: string
): string {
  return [
    'Age Difference Calculator — Omega Calculators',
    '',
    `Method: ${result.method}`,
    `Person 1: ${result.person1Summary}`,
    `Person 2: ${result.person2Summary}`,
    '',
    `Age difference: ${result.primaryLabel}`,
    `Exact: ${result.isExact ? 'yes' : 'no'} (${result.precision})`,
    `Older: ${personLabel(result.olderPerson)}`,
    `Younger: ${personLabel(result.youngerPerson)}`,
    `Completed months: ${result.totalMonths}`,
    result.totalDays != null
      ? `Total days: ${result.totalDays.toLocaleString('en-US')}`
      : 'Total days: n/a (need dates of birth)',
    '',
    result.explanation,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

export { isValidDate, formatLongDate };
