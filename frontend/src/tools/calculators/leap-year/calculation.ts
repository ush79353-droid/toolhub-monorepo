import { isLeapYear as gregorianIsLeapYear } from '../age/calculation';
import type {
  LeapYearRangeResult,
  LeapYearResult,
  LeapYearSingleResult,
} from './types';
import { DISCLAIMER, MAX_LISTED_LEAP_YEARS, MODEL_NOTE } from './types';

export function isLeapYear(year: number): boolean {
  return gregorianIsLeapYear(year);
}

export function getDaysInYear(year: number): number {
  return isLeapYear(year) ? 366 : 365;
}

export function getFebruaryDays(year: number): number {
  return isLeapYear(year) ? 29 : 28;
}

export function getNextLeapYear(year: number): number {
  let y = Math.floor(year) + 1;
  // ponytail: Gregorian leap density ~1/4; hard ceiling avoids runaway loops on bad input
  const ceiling = y + 16;
  while (y <= ceiling) {
    if (isLeapYear(y)) return y;
    y += 1;
  }
  // Fallback search a bit further (should never hit for valid Gregorian years)
  while (y < year + 1000) {
    if (isLeapYear(y)) return y;
    y += 1;
  }
  return y;
}

/** Count of leap years in 1..year inclusive. */
function countLeapYearsUpTo(year: number): number {
  if (year < 1) return 0;
  const y = Math.floor(year);
  return Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400);
}

export function countLeapYears(startYear: number, endYear: number): number {
  const start = Math.floor(startYear);
  const end = Math.floor(endYear);
  if (end < start) return 0;
  return countLeapYearsUpTo(end) - countLeapYearsUpTo(start - 1);
}

export function getLeapYearRange(
  startYear: number,
  endYear: number
): LeapYearRangeResult {
  const start = Math.floor(startYear);
  const end = Math.floor(endYear);
  const totalLeapYears = countLeapYears(start, end);
  const span = end - start + 1;
  const commonYears = span - totalLeapYears;

  const leapYears: number[] = [];
  let listTruncated = false;
  for (let y = start; y <= end; y += 1) {
    if (!isLeapYear(y)) continue;
    if (leapYears.length >= MAX_LISTED_LEAP_YEARS) {
      listTruncated = true;
      break;
    }
    leapYears.push(y);
  }

  return {
    startYear: start,
    endYear: end,
    leapYears,
    totalLeapYears,
    commonYears,
    listTruncated,
  };
}

export function buildSingleResult(year: number): LeapYearSingleResult {
  const leap = isLeapYear(year);
  return {
    year,
    isLeapYear: leap,
    statusLabel: leap ? 'Leap year' : 'Not a leap year',
    daysInYear: getDaysInYear(year),
    februaryDays: getFebruaryDays(year),
    nextLeapYear: getNextLeapYear(year),
  };
}

export function buildResult(
  single: LeapYearSingleResult | null,
  range: LeapYearRangeResult | null
): LeapYearResult {
  return {
    single,
    range,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: LeapYearResult,
  pageUrl: string
): string {
  const lines: string[] = [
    'Leap Year Calculator — Omega Calculators',
    '',
  ];

  if (result.single) {
    const s = result.single;
    lines.push(
      `Year: ${s.year}`,
      `Status: ${s.statusLabel}`,
      `Days in year: ${s.daysInYear}`,
      `February days: ${s.februaryDays}`,
      `Next leap year: ${s.nextLeapYear}`,
      ''
    );
  }

  if (result.range) {
    const r = result.range;
    lines.push(
      `Range: ${r.startYear}–${r.endYear}`,
      `Total leap years: ${r.totalLeapYears}`,
      `Common years: ${r.commonYears}`,
      `Leap years${r.listTruncated ? ' (partial list)' : ''}: ${
        r.leapYears.length ? r.leapYears.join(', ') : '—'
      }`,
      ''
    );
  }

  lines.push(result.modelNote, result.disclaimer, '', pageUrl);
  return lines.filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n');
}
