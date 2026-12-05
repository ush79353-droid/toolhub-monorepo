/**
 * Days Until Valentine's Day — exclusive calendar days to the next February 14.
 * From after Feb 14 → next year’s Feb 14; From on Feb 14 → 0.
 */

export const MODEL_NOTE =
  'Target = next February 14 relative to From. Days = exclusive UTC calendar-day span (To − From). Same day (Feb 14) → 0. After Feb 14, target advances one year. Leap days between From and target are included.';

export const DISCLAIMER =
  'Educational calendar helper only—not gift, travel, or relationship advice.';

export interface DaysUntilValentinesDayInput {
  fromDate: string;
}

export interface DaysUntilValentinesDayResult {
  totalDays: number;
  targetDateIso: string;
  targetYear: number;
  isToday: boolean;
  usesNextYear: boolean;
  fromDateIso: string;
  fromLabel: string;
  targetLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DaysUntilValentinesDayFieldErrors = {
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
): DaysUntilValentinesDayInput {
  return { fromDate };
}

export function createBlankInput(): DaysUntilValentinesDayInput {
  return { fromDate: '' };
}
