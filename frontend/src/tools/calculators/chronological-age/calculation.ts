import {
  calculateExactAge,
  calculateNextBirthday,
  calculateTotalDays,
  calculateTotalWeeks,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  getWeekdayOfBirth,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type { ChronologicalAgeResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  isValidDate,
  parseDateOnly,
  formatLongDate,
  compareCalendarDates,
  calculateExactAge,
  calculateTotalDays,
  calculateTotalWeeks,
  calculateNextBirthday,
  getWeekdayOfBirth,
  formatExactAge,
};

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !isValidDate(trimmed)) return null;
  return trimmed;
}

export function getDayOfWeek(iso: string): string {
  return getWeekdayOfBirth(iso);
}

export function formatCalendarDate(iso: string): string {
  return formatLongDate(iso);
}

export function formatChronologicalAge(
  years: number,
  months: number,
  days: number
): string {
  return formatExactAge({ years, months, days });
}

export function calculateCompletedYears(
  birthIso: string,
  comparisonIso: string
): number {
  return calculateExactAge(birthIso, comparisonIso).years;
}

export function calculateCompletedMonths(
  birthIso: string,
  comparisonIso: string
): number {
  const age = calculateExactAge(birthIso, comparisonIso);
  return age.years * 12 + age.months;
}

export function calculateDaysUntilBirthday(
  birthIso: string,
  comparisonIso: string
): number {
  return calculateNextBirthday(birthIso, comparisonIso).daysUntil;
}

export function calculateChronologicalAge(
  birthIso: string,
  comparisonIso: string
): ChronologicalAgeResult {
  if (!isValidDate(birthIso) || !isValidDate(comparisonIso)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(comparisonIso, birthIso) < 0) {
    throw new Error('Comparison before birth');
  }

  const age = calculateExactAge(birthIso, comparisonIso);
  const totalDays = calculateTotalDays(birthIso, comparisonIso, false);
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const totalMonths = age.years * 12 + age.months;
  const next = calculateNextBirthday(birthIso, comparisonIso);
  const isBirthdayToday = next.daysUntil === 0;

  let statusMessage: string;
  if (isBirthdayToday && age.years === 0 && age.months === 0 && age.days === 0) {
    statusMessage = 'Born today — chronological age is 0 years, 0 months, 0 days.';
  } else if (isBirthdayToday) {
    statusMessage = `Happy birthday — turning ${age.years} today.`;
  } else {
    statusMessage = `You were born on a ${getWeekdayOfBirth(birthIso)}.`;
  }

  return {
    dateOfBirthIso: birthIso,
    comparisonDateIso: comparisonIso,
    dateOfBirthLabel: formatLongDate(birthIso),
    comparisonDateLabel: formatLongDate(comparisonIso),
    years: age.years,
    months: age.months,
    days: age.days,
    totalDays,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalMonths,
    birthDayOfWeek: getWeekdayOfBirth(birthIso),
    comparisonDayOfWeek: getWeekdayOfBirth(comparisonIso),
    nextBirthdayIso: next.iso,
    nextBirthdayLabel: formatLongDate(next.iso),
    daysUntilBirthday: next.daysUntil,
    ageTurning: next.ageTurning,
    isBirthdayToday,
    statusMessage,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ChronologicalAgeResult,
  pageUrl: string
): string {
  return [
    'Chronological Age Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.dateOfBirthLabel} (${result.birthDayOfWeek})`,
    `Comparison date: ${result.comparisonDateLabel} (${result.comparisonDayOfWeek})`,
    '',
    `Age: ${formatChronologicalAge(result.years, result.months, result.days)}`,
    `Total months: ${result.totalMonths.toLocaleString('en-US')}`,
    `Total days: ${result.totalDays.toLocaleString('en-US')}`,
    `Total weeks: ${result.totalWeeks.toLocaleString('en-US')} (+${result.weekRemainderDays}d)`,
    '',
    `Next birthday: ${result.nextBirthdayLabel}`,
    `Days until next birthday: ${result.daysUntilBirthday}`,
    '',
    result.statusMessage,
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
