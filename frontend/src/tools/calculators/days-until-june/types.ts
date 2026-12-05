/**
 * Days Until June — exclusive calendar days to the next June 1.
 * From after Jun 1 → next year’s Jun 1; From on Jun 1 → 0.
 */

export const MODEL_NOTE =
  'Target = next June 1 relative to From. Days = exclusive UTC calendar-day span (To − From). Same day (Jun 1) → 0. After Jun 1, target advances one year. Leap days between From and target are included.';

export const DISCLAIMER =
  'Educational calendar helper only—not travel, holiday, or deadline advice.';

export interface DaysUntilJuneInput {
  fromDate: string;
}

export interface DaysUntilJuneResult {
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

export type DaysUntilJuneFieldErrors = {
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
): DaysUntilJuneInput {
  return { fromDate };
}

export function createBlankInput(): DaysUntilJuneInput {
  return { fromDate: '' };
}
