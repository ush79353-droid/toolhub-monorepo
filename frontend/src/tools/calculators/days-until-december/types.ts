/**
 * Days Until December — exclusive calendar days to the next December 1.
 * From after Dec 1 → next year’s Dec 1; From on Dec 1 → 0.
 */

export const MODEL_NOTE =
  'Target = next December 1 relative to From. Days = exclusive UTC calendar-day span (To − From). Same day (Dec 1) → 0. After Dec 1, target advances one year. Leap days between From and target are included.';

export const DISCLAIMER =
  'Educational calendar helper only—not travel, holiday, or deadline advice.';

export interface DaysUntilDecemberInput {
  fromDate: string;
}

export interface DaysUntilDecemberResult {
  totalDays: number;
  targetDateIso: string;
  targetYear: number;
  isToday: boolean;
  fromDateIso: string;
  fromLabel: string;
  targetLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DaysUntilDecemberFieldErrors = {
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
): DaysUntilDecemberInput {
  return { fromDate };
}

export function createBlankInput(): DaysUntilDecemberInput {
  return { fromDate: '' };
}
