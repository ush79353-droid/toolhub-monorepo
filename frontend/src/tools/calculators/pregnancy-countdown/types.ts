/**
 * Pregnancy Countdown — LMP + 280 day EDD or direct due-date countdown.
 * Educational estimate only (not clinical dating).
 */

export const LMP_GESTATION_DAYS = 280;

export const MODEL_NOTE =
  'Estimated due date from LMP uses a conventional 280-day (40-week) calendar span: EDD = LMP + 280. When To is filled, To is treated as the known due date and 280 days are not added again. Gestational age and progress use exclusive calendar days from the LMP reference (or LMP-equivalent = EDD − 280) through today. Progress = elapsedDays / 280 × 100, clamped 0–100. Overdue means the estimated due date is before today—not a medical diagnosis.';

export const DISCLAIMER =
  'Educational pregnancy countdown only. Estimated due dates are not exact predictions of delivery. Confirm dating and care with a qualified healthcare professional.';

export type PregnancyCountdownStatus =
  | 'remaining'
  | 'due-today'
  | 'overdue';

export type PregnancyCountdownMode = 'lmp' | 'direct-due' | 'lmp-and-due';

export interface PregnancyCountdownInput {
  /** First day of last menstrual period (LMP), or blank when using due date only. */
  fromDate: string;
  /** Known/estimated due date. Blank → compute EDD = From + 280 when From is set. */
  toDate: string;
}

export interface PregnancyCountdownResult {
  mode: PregnancyCountdownMode;
  asOfIso: string;
  asOfLabel: string;
  lmpIso: string;
  lmpLabel: string;
  dueDateIso: string;
  dueDateLabel: string;
  /** Exclusive calendar days from LMP to as-of (gestational age days). */
  elapsedDays: number;
  completedWeeks: number;
  remainingDaysInWeek: number;
  gestationalLabel: string;
  /** Signed days: due − asOf. Positive remaining; 0 due today; negative overdue. */
  signedDaysRemaining: number;
  daysRemaining: number;
  daysOverdue: number;
  status: PregnancyCountdownStatus;
  statusLabel: string;
  primaryLabel: string;
  progressPercent: number;
  eddComputedFromLmp: boolean;
  modelNote: string;
  disclaimer: string;
}

export type PregnancyCountdownFieldErrors = {
  form?: string;
  fromDate?: string;
  toDate?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(): PregnancyCountdownInput {
  return {
    fromDate: '',
    toDate: '',
  };
}

export function createBlankInput(): PregnancyCountdownInput {
  return {
    fromDate: '',
    toDate: '',
  };
}
