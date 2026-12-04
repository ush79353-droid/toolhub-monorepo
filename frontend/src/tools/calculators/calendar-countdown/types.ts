/**
 * Calendar Countdown — absolute exclusive calendar-day difference (UTC date-only).
 * Same day → 0. Reverse From/To → same count, direction backward.
 */

export const MODEL_NOTE =
  'Countdown = absolute difference of UTC calendar-day indices (Date.UTC year/month/day ÷ 86400000). Exclusive span: same dates → 0 days; From→To forward or reverse share the same count. Leap days that fall strictly between the dates are included. Not a business-day or wall-clock elapsed-time counter.';

export const DISCLAIMER =
  'Educational calendar-day helper only—not scheduling, travel, or legal deadline advice.';

export type CountdownDirection = 'forward' | 'backward' | 'same-day';

export interface CalendarCountdownInput {
  fromDate: string;
  toDate: string;
}

export interface CalendarCountdownResult {
  totalDays: number;
  direction: CountdownDirection;
  fromDateIso: string;
  toDateIso: string;
  fromLabel: string;
  toLabel: string;
  primaryLabel: string;
  directionLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type CalendarCountdownFieldErrors = {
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

export function createEmptyInput(
  fromDate = localTodayIso()
): CalendarCountdownInput {
  return {
    fromDate,
    toDate: '',
  };
}

export function createBlankInput(): CalendarCountdownInput {
  return {
    fromDate: '',
    toDate: '',
  };
}
