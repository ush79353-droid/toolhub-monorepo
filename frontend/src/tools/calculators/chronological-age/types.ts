/**
 * Chronological Age Calculator — exact calendar Y/M/D from DOB to comparison date.
 * Reuses Age Calculator arithmetic. Feb 29 next birthday → March 1 in non-leap years.
 */

export const MODEL_NOTE =
  'Chronological age uses calendar years, months, and days (shared Age Calculator engine)—not days÷365. Total days are date-only UTC differences; weeks = ⌊days÷7⌋. Feb 29 birthdays use March 1 as the observed next birthday in non-leap years. Biological age is not calculated.';

export const DISCLAIMER =
  'Educational chronological age only—not medical advice, developmental assessment, or biological-age estimation.';

export interface ChronologicalAgeInput {
  dateOfBirth: string;
  comparisonDate: string;
  detailsOpen: boolean;
}

export interface ChronologicalAgeResult {
  dateOfBirthIso: string;
  comparisonDateIso: string;
  dateOfBirthLabel: string;
  comparisonDateLabel: string;
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalMonths: number;
  birthDayOfWeek: string;
  comparisonDayOfWeek: string;
  nextBirthdayIso: string;
  nextBirthdayLabel: string;
  daysUntilBirthday: number;
  ageTurning: number;
  isBirthdayToday: boolean;
  statusMessage: string;
  modelNote: string;
  disclaimer: string;
}

export type ChronologicalAgeFieldErrors = {
  dateOfBirth?: string;
  comparisonDate?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  comparisonDate = localTodayIso()
): ChronologicalAgeInput {
  return {
    dateOfBirth: '2000-03-15',
    comparisonDate,
    detailsOpen: true,
  };
}

export function createBlankInput(
  comparisonDate = localTodayIso()
): ChronologicalAgeInput {
  return {
    dateOfBirth: '',
    comparisonDate,
    detailsOpen: true,
  };
}
