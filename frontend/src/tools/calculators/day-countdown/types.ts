/**
 * Day Countdown — exclusive calendar-day difference (UTC date-only).
 * Future To → days remaining; past To → days elapsed; same day → 0.
 * Signed day delta is preserved (not silently absolutized without direction).
 */

export const MODEL_NOTE =
  'Days = To − From using UTC calendar-day indices (Date.UTC ÷ 86400000). Exclusive span: same dates → 0; starting day not counted. Positive signed days = remaining; negative = elapsed. Leap days between the dates are included. DST does not change the calendar-day count.';

export const DISCLAIMER =
  'Educational calendar-day helper only—not scheduling, travel, or legal deadline advice.';

export type DayCountdownDirection = 'future' | 'past' | 'same-day';

export interface DayCountdownInput {
  fromDate: string;
  toDate: string;
}

export interface DayCountdownResult {
  signedDays: number;
  absoluteDays: number;
  direction: DayCountdownDirection;
  fromDateIso: string;
  toDateIso: string;
  fromLabel: string;
  toLabel: string;
  primaryLabel: string;
  directionLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DayCountdownFieldErrors = {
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

export function createEmptyInput(fromDate = localTodayIso()): DayCountdownInput {
  return {
    fromDate,
    toDate: '',
  };
}

export function createBlankInput(): DayCountdownInput {
  return {
    fromDate: '',
    toDate: '',
  };
}
