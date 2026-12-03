import {
  calculateTotalDays,
  compareCalendarDates,
  formatLongDate,
  getDaysInMonth,
  getWeekdayOfBirth,
  isLeapYear,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import { calculateNextBirthday } from '../birthday/calculation';
import { addMonths } from '../calendar/calculation';
import type { HalfBirthdayResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  parseDateOnly,
  isLeapYear,
  getDaysInMonth,
  formatLongDate,
  addMonths,
};

function toIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function validateDate(raw: string): boolean {
  return isValidDate(raw.trim());
}

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function isValidCalendarDate(iso: string): boolean {
  return isValidDate(iso);
}

export function isValidBirthDate(birthIso: string, todayIso: string): boolean {
  if (!isValidDate(birthIso) || !isValidDate(todayIso)) return false;
  return compareCalendarDates(birthIso, todayIso) <= 0;
}

export function formatBirthdayDate(iso: string): string {
  return formatLongDate(iso);
}

/** Add calendar months with end-of-month clamp (reuses Calendar helper). */
export function addCalendarMonths(iso: string, months: number): string {
  return addMonths(iso, months);
}

/**
 * Half-birthday month/day for a given calendar year (clamp day to month length).
 * Born Mar 15 → Sep 15; born Oct 15 → Apr 15; born Aug 31 → Feb 28/29.
 */
export function halfBirthdayInYear(
  birthMonth: number,
  birthDay: number,
  year: number
): { month: number; day: number; iso: string } {
  let month = birthMonth + 6;
  if (month > 12) month -= 12;
  const day = Math.min(birthDay, getDaysInMonth(year, month));
  return { month, day, iso: toIso(year, month, day) };
}

/** Canonical half-birthday date from DOB + 6 calendar months. */
export function getHalfBirthday(birthIso: string): string {
  if (!isValidDate(birthIso)) throw new Error('Invalid birth date');
  return addCalendarMonths(birthIso, 6);
}

export function getNextHalfBirthday(
  birthIso: string,
  todayIso: string
): { iso: string; daysUntil: number } {
  const birth = parseDateOnly(birthIso);
  const today = parseDateOnly(todayIso);
  if (!birth || !today) throw new Error('Invalid date');

  let year = today.year;
  let { iso } = halfBirthdayInYear(birth.month, birth.day, year);
  if (compareCalendarDates(iso, todayIso) < 0) {
    year += 1;
    iso = halfBirthdayInYear(birth.month, birth.day, year).iso;
  }
  return {
    iso,
    daysUntil: calculateTotalDays(todayIso, iso, false),
  };
}

export function getNextBirthday(
  birthIso: string,
  todayIso: string
): { iso: string; daysUntil: number } {
  const next = calculateNextBirthday(birthIso, todayIso);
  return { iso: next.iso, daysUntil: next.daysUntil };
}

export function getHalfBirthdayResult(
  birthIso: string,
  todayIso: string
): HalfBirthdayResult {
  if (!isValidDate(birthIso) || !isValidDate(todayIso)) {
    throw new Error('Invalid date');
  }
  if (!isValidBirthDate(birthIso, todayIso)) {
    throw new Error('Birth date cannot be in the future');
  }

  const birth = parseDateOnly(birthIso)!;
  // Leap year probe so Aug 31 pattern can show day 29 when applicable as max day
  const pattern = halfBirthdayInYear(birth.month, birth.day, 2024);
  const nextHalf = getNextHalfBirthday(birthIso, todayIso);
  const nextBday = getNextBirthday(birthIso, todayIso);

  return {
    birthDateIso: birthIso,
    birthDateLabel: formatLongDate(birthIso),
    halfBirthdayMonth: pattern.month,
    halfBirthdayDay: pattern.day,
    nextHalfBirthdayIso: nextHalf.iso,
    nextHalfBirthdayLabel: formatLongDate(nextHalf.iso),
    nextHalfBirthdayWeekday: getWeekdayOfBirth(nextHalf.iso),
    daysUntilHalf: nextHalf.daysUntil,
    nextBirthdayIso: nextBday.iso,
    nextBirthdayLabel: formatLongDate(nextBday.iso),
    nextBirthdayWeekday: getWeekdayOfBirth(nextBday.iso),
    daysUntilBirthday: nextBday.daysUntil,
    contextualMessage: `Your next half birthday is ${formatLongDate(nextHalf.iso)}.`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: HalfBirthdayResult,
  pageUrl: string
): string {
  return [
    'Half Birthday Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel}`,
    `Next half birthday: ${result.nextHalfBirthdayWeekday}, ${result.nextHalfBirthdayLabel}`,
    `Days until half birthday: ${result.daysUntilHalf}`,
    `Next birthday: ${result.nextBirthdayWeekday}, ${result.nextBirthdayLabel}`,
    `Days until birthday: ${result.daysUntilBirthday}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
