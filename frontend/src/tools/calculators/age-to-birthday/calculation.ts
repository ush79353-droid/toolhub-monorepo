/**
 * Age ↔ Birthday engine. Reuses Age Calculator calendar helpers.
 * Month-end clamp when subtracting months; Feb 29 → Mar 1 in non-leap years.
 */

import {
  anniversaryInYear,
  calculateExactAge,
  calculateNextBirthday,
  calculateTotalDays,
  calculateTotalWeeks,
  formatExactAge,
  formatLongDate,
  getDaysInMonth,
  getWeekdayOfBirth,
  isLeapYear,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type { ExactAge } from '../age/types';
import type {
  AgeBreakdown,
  AgeToBirthdayInput,
  AgeToBirthdayResult,
  CalcMode,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  anniversaryInYear,
  calculateExactAge,
  calculateNextBirthday,
  calculateTotalDays,
  formatExactAge,
  formatLongDate,
  getDaysInMonth,
  getWeekdayOfBirth,
  isLeapYear,
  isValidDate,
  parseDateOnly,
};

function toIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** Clamp day to last day of month (month-end convention). */
export function clampDay(year: number, month: number, day: number): number {
  return Math.min(day, getDaysInMonth(year, month));
}

/**
 * Subtract calendar months with month-end clamp.
 * Example: 2026-03-31 − 1 month → 2026-02-28 (or 29 in leap year).
 */
export function subtractCalendarMonths(
  year: number,
  month: number,
  day: number,
  months: number,
): { year: number; month: number; day: number } {
  const idx = year * 12 + (month - 1) - months;
  const y = Math.floor(idx / 12);
  const m = (idx % 12) + 1;
  return { year: y, month: m, day: clampDay(y, m, day) };
}

/** Subtract whole calendar days (UTC date-only). */
export function subtractCalendarDays(
  year: number,
  month: number,
  day: number,
  days: number,
): { year: number; month: number; day: number } {
  const utc = Date.UTC(year, month - 1, day) - days * 86_400_000;
  const d = new Date(utc);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  };
}

/**
 * Date of birth = reference − age (years, months, days) with month-end clamp.
 * Order: days → months (clamp) → years so results round-trip with calculateExactAge.
 * Example: Dec 7, 2026 − 25y 6m 15d → May 22, 2001.
 */
export function calculateBirthdayFromAge(
  referenceIso: string,
  years: number,
  months: number,
  days: number,
): string {
  const ref = parseDateOnly(referenceIso);
  if (!ref) throw new Error('Invalid reference date');
  if (years < 0 || months < 0 || days < 0) {
    throw new Error('Age parts cannot be negative');
  }

  const afterDays = subtractCalendarDays(ref.year, ref.month, ref.day, days);
  const afterMonths = subtractCalendarMonths(
    afterDays.year,
    afterDays.month,
    afterDays.day,
    months,
  );
  const y = afterMonths.year - years;
  const m = afterMonths.month;
  const d = clampDay(y, m, afterMonths.day);
  const iso = toIso(y, m, d);
  if (!isValidDate(iso)) throw new Error('Resulting date of birth is invalid');
  return iso;
}

export function parseTimeHm(
  value: string,
): { hours: number; minutes: number } | null {
  const trimmed = value.trim();
  const m = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (!m) return null;
  const hours = Number(m[1]);
  const minutes = Number(m[2]);
  if (
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return null;
  }
  return { hours, minutes };
}

/**
 * Calendar Y/M/D age, then hours/minutes from times of day.
 * If reference time-of-day is before birth time-of-day, borrow one day.
 */
export function calculateAgeWithTime(
  birthIso: string,
  birthTime: string,
  referenceIso: string,
  referenceTime: string,
): AgeBreakdown {
  const bt = parseTimeHm(birthTime);
  const rt = parseTimeHm(referenceTime);
  if (!bt || !rt) throw new Error('Invalid time');

  const birthMin = bt.hours * 60 + bt.minutes;
  const refMin = rt.hours * 60 + rt.minutes;

  let effectiveRef = referenceIso;
  let minuteRemainder = refMin - birthMin;

  if (minuteRemainder < 0) {
    const ref = parseDateOnly(referenceIso)!;
    const prev = subtractCalendarDays(ref.year, ref.month, ref.day, 1);
    effectiveRef = toIso(prev.year, prev.month, prev.day);
    minuteRemainder += 24 * 60;
  }

  if (effectiveRef < birthIso) {
    throw new Error('Birth timestamp is after the reference timestamp');
  }

  const exact = calculateExactAge(birthIso, effectiveRef);
  return {
    years: exact.years,
    months: exact.months,
    days: exact.days,
    hours: Math.floor(minuteRemainder / 60),
    minutes: minuteRemainder % 60,
  };
}

export function formatAgeBreakdown(age: AgeBreakdown): string {
  const base = formatExactAge({
    years: age.years,
    months: age.months,
    days: age.days,
  });
  if (age.hours == null || age.minutes == null) return base;
  const h = age.hours;
  const min = age.minutes;
  return `${base}, ${h} hour${h === 1 ? '' : 's'}, ${min} minute${min === 1 ? '' : 's'}`;
}

function ageFromExact(exact: ExactAge): AgeBreakdown {
  return {
    years: exact.years,
    months: exact.months,
    days: exact.days,
    hours: null,
    minutes: null,
  };
}

export function buildBirthdayToAgeResult(
  birthIso: string,
  referenceIso: string,
  countHoursMinutes: boolean,
  birthTime: string,
  referenceTime: string,
): AgeToBirthdayResult {
  const age = countHoursMinutes
    ? calculateAgeWithTime(birthIso, birthTime, referenceIso, referenceTime)
    : ageFromExact(calculateExactAge(birthIso, referenceIso));

  const totalDays = calculateTotalDays(birthIso, referenceIso, false);
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const next = calculateNextBirthday(birthIso, referenceIso);
  const ageLabel = formatAgeBreakdown(age);

  return {
    mode: 'birthdayToAge',
    dateOfBirthIso: birthIso,
    dateOfBirthLabel: formatLongDate(birthIso),
    dateOfBirthWeekday: getWeekdayOfBirth(birthIso),
    referenceDateIso: referenceIso,
    referenceDateLabel: formatLongDate(referenceIso),
    age,
    ageLabel,
    totalDays,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalMonths: age.years * 12 + age.months,
    nextBirthdayIso: next.iso,
    nextBirthdayLabel: formatLongDate(next.iso),
    nextBirthdayWeekday: getWeekdayOfBirth(next.iso),
    daysUntilBirthday: next.daysUntil,
    primaryLabel: 'Your Age',
    primaryValue: ageLabel,
    breakdown: [
      `Date of birth: ${formatLongDate(birthIso)} (${getWeekdayOfBirth(birthIso)})`,
      `Reference date: ${formatLongDate(referenceIso)}`,
      `Age: ${ageLabel}`,
      `Total days lived: ${totalDays.toLocaleString('en-US')}`,
      `Total weeks: ${weeks.toLocaleString('en-US')}${remainderDays ? ` (+ ${remainderDays} day${remainderDays === 1 ? '' : 's'})` : ''}`,
      `Completed months: ${age.years * 12 + age.months}`,
      `Next birthday: ${formatLongDate(next.iso)} (${getWeekdayOfBirth(next.iso)})`,
      `Days until next birthday: ${next.daysUntil}`,
    ].join('\n'),
    summaryText: '',
  };
}

export function buildAgeToBirthdayResult(
  referenceIso: string,
  years: number,
  months: number,
  days: number,
): AgeToBirthdayResult {
  const birthIso = calculateBirthdayFromAge(referenceIso, years, months, days);
  const exact = calculateExactAge(birthIso, referenceIso);
  const age = ageFromExact(exact);
  const totalDays = calculateTotalDays(birthIso, referenceIso, false);
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const next = calculateNextBirthday(birthIso, referenceIso);
  const ageLabel = formatAgeBreakdown(age);

  return {
    mode: 'ageToBirthday',
    dateOfBirthIso: birthIso,
    dateOfBirthLabel: formatLongDate(birthIso),
    dateOfBirthWeekday: getWeekdayOfBirth(birthIso),
    referenceDateIso: referenceIso,
    referenceDateLabel: formatLongDate(referenceIso),
    age,
    ageLabel,
    totalDays,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalMonths: age.years * 12 + age.months,
    nextBirthdayIso: next.iso,
    nextBirthdayLabel: formatLongDate(next.iso),
    nextBirthdayWeekday: getWeekdayOfBirth(next.iso),
    daysUntilBirthday: next.daysUntil,
    primaryLabel: 'Your Estimated Date of Birth',
    primaryValue: formatLongDate(birthIso),
    breakdown: [
      `Estimated date of birth: ${formatLongDate(birthIso)} (${getWeekdayOfBirth(birthIso)})`,
      `Reference date: ${formatLongDate(referenceIso)}`,
      `Age entered: ${formatExactAge({ years, months, days })}`,
      `Verified age on reference: ${ageLabel}`,
      `Total days: ${totalDays.toLocaleString('en-US')}`,
      `Total weeks: ${weeks.toLocaleString('en-US')}`,
      `Completed months: ${age.years * 12 + age.months}`,
      `Next birthday: ${formatLongDate(next.iso)} (${getWeekdayOfBirth(next.iso)})`,
      `Days until next birthday: ${next.daysUntil}`,
    ].join('\n'),
    summaryText: '',
  };
}

export function calculateAgeToBirthday(
  input: AgeToBirthdayInput,
): AgeToBirthdayResult {
  const mode: CalcMode = input.mode;
  let result: AgeToBirthdayResult;

  if (mode === 'ageToBirthday') {
    const years = Number(input.years);
    const months = Number(input.months || '0');
    const days = Number(input.days || '0');
    result = buildAgeToBirthdayResult(
      input.referenceDate,
      years,
      months,
      days,
    );
  } else {
    result = buildBirthdayToAgeResult(
      input.dateOfBirth,
      input.referenceDate,
      input.countHoursMinutes,
      input.birthTime,
      input.referenceTime,
    );
  }

  result.summaryText = formatResultSummary(result);
  return result;
}

export function formatResultSummary(result: AgeToBirthdayResult): string {
  return [
    'Age to Birthday Calculator — Omega Calculators',
    '',
    `Mode: ${result.mode === 'ageToBirthday' ? 'Age → Birthday' : 'Birthday → Age'}`,
    result.breakdown,
    '',
    MODEL_NOTE,
    DISCLAIMER,
  ].join('\n');
}
