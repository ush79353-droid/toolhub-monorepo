import type {
  AgeCalculationResult,
  AgeResultFormat,
  ExactAge,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isLeapYear(year: number): boolean {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

export function getDaysInMonth(year: number, month1to12: number): number {
  if (month1to12 < 1 || month1to12 > 12) throw new Error('Invalid month');
  return new Date(Date.UTC(year, month1to12, 0)).getUTCDate();
}

export function isValidDate(iso: string): boolean {
  const match = ISO_DATE.exec(iso.trim());
  if (!match) return false;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (y < 1 || y > 9999 || m < 1 || m > 12 || d < 1) return false;
  if (d > getDaysInMonth(y, m)) return false;
  return true;
}

export function parseDateOnly(
  iso: string
): { year: number; month: number; day: number } | null {
  if (!isValidDate(iso)) return null;
  const match = ISO_DATE.exec(iso.trim())!;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
}

/** Negative if a < b, 0 if equal, positive if a > b. */
export function compareCalendarDates(aIso: string, bIso: string): number {
  const a = parseDateOnly(aIso);
  const b = parseDateOnly(bIso);
  if (!a || !b) throw new Error('Invalid date for compare');
  if (a.year !== b.year) return a.year - b.year;
  if (a.month !== b.month) return a.month - b.month;
  return a.day - b.day;
}

export function calculateTotalDays(
  birthIso: string,
  calcIso: string,
  includeEndDate: boolean
): number {
  const a = parseDateOnly(birthIso);
  const b = parseDateOnly(calcIso);
  if (!a || !b) throw new Error('Invalid date');
  const from = Date.UTC(a.year, a.month - 1, a.day);
  const to = Date.UTC(b.year, b.month - 1, b.day);
  const exclusive = Math.round((to - from) / 86400000);
  if (exclusive < 0) throw new Error('Negative span');
  return includeEndDate ? exclusive + 1 : exclusive;
}

export function calculateExactAge(birthIso: string, calcIso: string): ExactAge {
  const birth = parseDateOnly(birthIso);
  const calc = parseDateOnly(calcIso);
  if (!birth || !calc) throw new Error('Invalid date');
  if (compareCalendarDates(calcIso, birthIso) < 0) {
    throw new Error('Calculation date before birth');
  }

  let years = calc.year - birth.year;
  let months = calc.month - birth.month;
  let days = calc.day - birth.day;

  // Borrow months until the day remainder is non-negative (handles 31→shorter months).
  while (days < 0) {
    months -= 1;
    const absMonths = years * 12 + months;
    const ref = addCalendarMonths(birth.year, birth.month, absMonths);
    days += getDaysInMonth(ref.year, ref.month);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

/** Birth month advanced by `deltaMonths` (can be negative). */
function addCalendarMonths(
  year: number,
  month1to12: number,
  deltaMonths: number
): { year: number; month: number } {
  const idx = year * 12 + (month1to12 - 1) + deltaMonths;
  return { year: Math.floor(idx / 12), month: (idx % 12) + 1 };
}

export function calculateTotalWeeks(totalDays: number): {
  weeks: number;
  remainderDays: number;
} {
  return {
    weeks: Math.floor(totalDays / 7),
    remainderDays: totalDays % 7,
  };
}

export function calculateTotalHours(totalDays: number): number {
  return totalDays * 24;
}

export function calculateTotalMinutes(totalDays: number): number {
  return totalDays * 1440;
}

export function calculateTotalSeconds(totalDays: number): number {
  return totalDays * 86400;
}

/** Observed birth anniversary in a given year (Feb 29 → Mar 1 if non-leap). */
export function anniversaryInYear(
  birthMonth: number,
  birthDay: number,
  year: number
): { month: number; day: number } {
  if (birthMonth === 2 && birthDay === 29 && !isLeapYear(year)) {
    return { month: 3, day: 1 };
  }
  return { month: birthMonth, day: birthDay };
}

export function calculateNextBirthday(
  birthIso: string,
  calcIso: string
): { iso: string; daysUntil: number; ageTurning: number } {
  const birth = parseDateOnly(birthIso)!;
  const calc = parseDateOnly(calcIso)!;
  const exact = calculateExactAge(birthIso, calcIso);

  let year = calc.year;
  let ann = anniversaryInYear(birth.month, birth.day, year);
  let iso = toIso(year, ann.month, ann.day);
  if (compareCalendarDates(iso, calcIso) < 0) {
    year += 1;
    ann = anniversaryInYear(birth.month, birth.day, year);
    iso = toIso(year, ann.month, ann.day);
  }
  // Birthday today → daysUntil 0; exact.years already includes today’s completed birthday.
  const daysUntil = calculateTotalDays(calcIso, iso, false);
  const ageTurning =
    compareCalendarDates(iso, calcIso) === 0
      ? exact.years
      : exact.years + 1;
  return { iso, daysUntil, ageTurning };
}

export function calculateDaysUntilBirthday(
  birthIso: string,
  calcIso: string
): number {
  return calculateNextBirthday(birthIso, calcIso).daysUntil;
}

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export function getWeekdayOfBirth(iso: string): string {
  const p = parseDateOnly(iso)!;
  const utc = new Date(Date.UTC(p.year, p.month - 1, p.day));
  return WEEKDAYS[utc.getUTCDay()]!;
}

/** Tropical Western zodiac from month/day (optional, not mathematical age). */
export function getZodiacSign(iso: string): string {
  const p = parseDateOnly(iso)!;
  const md = p.month * 100 + p.day;
  if (md >= 321 && md <= 419) return 'Aries';
  if (md >= 420 && md <= 520) return 'Taurus';
  if (md >= 521 && md <= 620) return 'Gemini';
  if (md >= 621 && md <= 722) return 'Cancer';
  if (md >= 723 && md <= 822) return 'Leo';
  if (md >= 823 && md <= 922) return 'Virgo';
  if (md >= 923 && md <= 1022) return 'Libra';
  if (md >= 1023 && md <= 1121) return 'Scorpio';
  if (md >= 1122 && md <= 1221) return 'Sagittarius';
  if (md >= 1222 || md <= 119) return 'Capricorn';
  if (md >= 120 && md <= 218) return 'Aquarius';
  return 'Pisces';
}

export function formatExactAge(age: ExactAge): string {
  return `${age.years} year${age.years === 1 ? '' : 's'}, ${age.months} month${age.months === 1 ? '' : 's'}, ${age.days} day${age.days === 1 ? '' : 's'}`;
}

export function formatLongDate(iso: string): string {
  const p = parseDateOnly(iso);
  if (!p) return iso;
  const date = new Date(Date.UTC(p.year, p.month - 1, p.day));
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatAgeResult(
  result: AgeCalculationResult,
  format: AgeResultFormat
): string {
  const { exactAge } = result;
  switch (format) {
    case 'years':
      return `${trimFixed(result.decimalYearsApprox, 4)} years (approx; days÷365.2425)`;
    case 'months':
      return `${result.totalMonths.toLocaleString('en-US')} completed months (+ ${exactAge.days} day${exactAge.days === 1 ? '' : 's'})`;
    case 'weeks':
      return `${result.totalWeeks.toLocaleString('en-US')} weeks` +
        (result.weekRemainderDays
          ? `, ${result.weekRemainderDays} day${result.weekRemainderDays === 1 ? '' : 's'}`
          : '');
    case 'days':
      return `${result.totalDays.toLocaleString('en-US')} days`;
    case 'hours':
      return `${result.totalHours.toLocaleString('en-US')} hours`;
    case 'minutes':
      return `${result.totalMinutes.toLocaleString('en-US')} minutes`;
    case 'seconds':
      return `${result.totalSeconds.toLocaleString('en-US')} seconds`;
    case 'years-months-days':
    default:
      return formatExactAge(exactAge);
  }
}

export function calculateAge(
  birthIso: string,
  calcIso: string,
  includeEndDate: boolean,
  resultFormat: AgeResultFormat
): AgeCalculationResult {
  const exactAge = calculateExactAge(birthIso, calcIso);
  const totalDays = calculateTotalDays(birthIso, calcIso, includeEndDate);
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const next = calculateNextBirthday(birthIso, calcIso);
  const totalMonths = exactAge.years * 12 + exactAge.months;
  const decimalYearsApprox = totalDays / 365.2425;

  const result: AgeCalculationResult = {
    exactAge,
    totalMonths,
    totalDays,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalHours: calculateTotalHours(totalDays),
    totalMinutes: calculateTotalMinutes(totalDays),
    totalSeconds: calculateTotalSeconds(totalDays),
    decimalYearsApprox,
    birthDateLabel: formatLongDate(birthIso),
    calculationDateLabel: formatLongDate(calcIso),
    weekdayOfBirth: getWeekdayOfBirth(birthIso),
    nextBirthdayIso: next.iso,
    nextBirthdayLabel: formatLongDate(next.iso),
    nextBirthdayWeekday: getWeekdayOfBirth(next.iso),
    daysUntilBirthday: next.daysUntil,
    ageOnNextBirthday: next.ageTurning,
    zodiacSign: getZodiacSign(birthIso),
    primaryLabel: '',
    includeEndDate,
    resultFormat,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
  result.primaryLabel = formatAgeResult(result, resultFormat);
  return result;
}

export function formatResultSummary(
  result: AgeCalculationResult,
  pageUrl: string
): string {
  return [
    'Age Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel} (${result.weekdayOfBirth})`,
    `Calculate age on: ${result.calculationDateLabel}`,
    `Include end date in total days: ${result.includeEndDate ? 'yes' : 'no'}`,
    '',
    `Exact age: ${formatExactAge(result.exactAge)}`,
    `Primary display: ${result.primaryLabel}`,
    `Total months: ${result.totalMonths}`,
    `Total days: ${result.totalDays.toLocaleString('en-US')}`,
    `Total weeks: ${result.totalWeeks.toLocaleString('en-US')}`,
    `Total hours: ${result.totalHours.toLocaleString('en-US')}`,
    '',
    `Next birthday: ${result.nextBirthdayLabel} (${result.nextBirthdayWeekday})`,
    `Days until next birthday: ${result.daysUntilBirthday}`,
    `Age on next birthday: ${result.ageOnNextBirthday}`,
    `Zodiac (optional): ${result.zodiacSign}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

function toIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function trimFixed(n: number, digits: number): string {
  const s = n.toFixed(digits);
  return s.replace(/\.?0+$/, '') || '0';
}
