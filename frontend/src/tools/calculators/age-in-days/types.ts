/**
 * Age in Days Calculator — elapsed calendar days from DOB to an as-of date.
 * Reuses Age Calculator UTC date-only arithmetic. Birth date is day zero.
 */

export const MODEL_NOTE =
  'Total days are exclusive elapsed calendar days (UTC date-only): same dates → 0. Calendar Y/M/D uses the shared Age Calculator borrow rules. Weeks = floor(days÷7). Hours/minutes/seconds = days×24/1440/86400 (not DST-aware wall-clock spans).';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification or medical advice.';

export interface AgeInDaysInput {
  dateOfBirth: string;
  asOfDate: string;
}

export interface AgeInDaysResult {
  totalDays: number;
  totalWeeks: number;
  remainingDays: number;
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  birthDateLabel: string;
  asOfDateLabel: string;
  exactAgeLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type AgeInDaysFieldErrors = {
  form?: string;
  dateOfBirth?: string;
  asOfDate?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(asOfDate = localTodayIso()): AgeInDaysInput {
  return {
    dateOfBirth: '',
    asOfDate,
  };
}

export function createBlankInput(asOfDate = localTodayIso()): AgeInDaysInput {
  return {
    dateOfBirth: '',
    asOfDate,
  };
}
