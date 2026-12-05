/**
 * Christmas Countdown — exclusive calendar days to the next December 25.
 * From after Dec 25 → next year’s Dec 25; From on Dec 25 → 0.
 */

export const MODEL_NOTE =
  'Target = next December 25 relative to From. Days = exclusive UTC calendar-day span (Christmas − From). Same day (Dec 25) → 0. After Dec 25, target advances one year. Leap days between From and target are included.';

export const DISCLAIMER =
  'Educational calendar helper only—Western Gregorian Christmas on December 25. Not a shopping, travel, or liturgical calendar service.';

export interface ChristmasCountdownInput {
  fromDate: string;
}

export interface ChristmasCountdownResult {
  totalDays: number;
  targetDateIso: string;
  targetYear: number;
  isToday: boolean;
  usesNextYear: boolean;
  fromDateIso: string;
  fromLabel: string;
  targetLabel: string;
  primaryLabel: string;
  weekdayLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type ChristmasCountdownFieldErrors = {
  form?: string;
  fromDate?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  fromDate = localTodayIso()
): ChristmasCountdownInput {
  return { fromDate };
}

export function createBlankInput(): ChristmasCountdownInput {
  return { fromDate: '' };
}
