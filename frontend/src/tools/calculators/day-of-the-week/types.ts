/**
 * Day of the Week Calculator — Gregorian date → weekday (UTC date-only).
 */

export const MODEL_NOTE =
  'Weekday uses Gregorian calendar date-only arithmetic via UTC (no local timezone shift). Supported range is years 1–9999. This is not a Julian/Gregorian historical conversion tool.';

export const DISCLAIMER =
  'Educational Gregorian weekday lookup only—not legal dating advice, and not a claim about pre-Gregorian historical calendars.';

export const GUIDANCE_NOTE =
  'Select a date with the calendar picker. The weekday updates automatically for any valid Gregorian date.';

export interface DayOfWeekInput {
  selectedDate: string;
}

export interface DayOfWeekResult {
  selectedDateIso: string;
  selectedDateLabel: string;
  weekday: string;
  weekdayIndex: number;
  year: number;
  month: number;
  day: number;
  isLeapYear: boolean;
  modelNote: string;
  disclaimer: string;
}

export type DayOfWeekFieldErrors = {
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

export function createEmptyInput(today = localTodayIso()): DayOfWeekInput {
  return { selectedDate: today };
}

export function createBlankInput(): DayOfWeekInput {
  return { selectedDate: '' };
}
