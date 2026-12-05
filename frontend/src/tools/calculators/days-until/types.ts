/**
 * Days Until — exclusive calendar-day countdown (UTC date-only).
 * Future To → days until; past To → days since (signed negative); same day → 0.
 */

export const MODEL_NOTE =
  'Days Until = To − From using UTC calendar-day indices. Exclusive span: starting day not counted; same dates → 0. Positive = days until; negative = days since (inputs never swapped). Leap days between the dates are included. DST does not change the calendar-day count.';

export const DISCLAIMER =
  'Educational calendar helper only—not scheduling, travel, or legal deadline advice.';

export type DaysUntilDirection = 'future' | 'past' | 'same-day';

export interface DaysUntilInput {
  fromDate: string;
  toDate: string;
}

export interface DaysUntilResult {
  signedDays: number;
  totalDays: number;
  isPastDate: boolean;
  direction: DaysUntilDirection;
  fromDateIso: string;
  toDateIso: string;
  fromLabel: string;
  toLabel: string;
  primaryLabel: string;
  directionLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DaysUntilFieldErrors = {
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

export function createEmptyInput(fromDate = localTodayIso()): DaysUntilInput {
  return {
    fromDate,
    toDate: '',
  };
}

export function createBlankInput(): DaysUntilInput {
  return {
    fromDate: '',
    toDate: '',
  };
}
