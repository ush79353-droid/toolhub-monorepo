/**
 * Day of the Year Calculator — ordinal day, days remaining, leap-year summary.
 * Day number is 1-based (Jan 1 = 1). Remaining = totalDaysInYear − dayOfYear.
 */

export const MODEL_NOTE =
  'Ordinal day uses UTC date-only arithmetic from January 1 of the selected year (Gregorian). Days remaining are calendar days strictly after the selected date. Leap years follow the divisible-by-400 / by-4-not-100 rule.';

export const DISCLAIMER =
  'Educational Gregorian ordinal-date tool only—not an astronomical Julian Day Number converter, and not legal dating advice.';

export interface DayOfYearInput {
  selectedDate: string;
}

export interface DayOfYearResult {
  selectedDateIso: string;
  selectedDateLabel: string;
  weekday: string;
  dayOfYear: number;
  totalDaysInYear: number;
  daysRemaining: number;
  daysElapsed: number;
  isLeapYear: boolean;
  year: number;
  month: number;
  day: number;
  progressPercent: number;
  ordinalLabel: string;
  remainingLabel: string;
  modelNote: string;
  disclaimer: string;
}

/** Present-date snapshot (local calendar day). */
export interface PresentDateInfo {
  dateIso: string;
  dateLabel: string;
  weekday: string;
  dayOfYear: number;
  totalDaysInYear: number;
  daysRemaining: number;
  isLeapYear: boolean;
  year: number;
  summaryLine: string;
  remainingLine: string;
}

export type DayOfYearFieldErrors = {
  selectedDate?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(today = localTodayIso()): DayOfYearInput {
  return { selectedDate: today };
}

export function createBlankInput(): DayOfYearInput {
  return { selectedDate: '' };
}
