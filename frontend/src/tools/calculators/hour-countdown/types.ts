/**
 * Hour Countdown Calculator — From/To local datetime → total hours (+ days/min/sec).
 */

export const MODEL_NOTE =
  'Total hours = (To − From) ÷ 3,600,000 ms using local wall-clock timestamps. DST transitions change elapsed milliseconds—calendar days are not assumed to be exactly 24 hours.';

export const DISCLAIMER =
  'Educational hour countdown helper only—not a calendar sync, alarm, or notification service.';

export interface HourCountdownInput {
  /** datetime-local: YYYY-MM-DDTHH:mm[:ss] */
  fromIsoLocal: string;
  toIsoLocal: string;
}

export interface HourCountdownResult {
  totalMilliseconds: number;
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
  /** Whole days from the millisecond span. */
  days: number;
  /** Remaining whole hours after days. */
  hours: number;
  minutes: number;
  seconds: number;
  isZero: boolean;
  isValid: boolean;
  /** Primary display, e.g. "31 hours" or "2.5 hours". */
  formattedHours: string;
  /** Secondary, e.g. "1 day, 7 hours". */
  formattedBreakdown: string;
  fromLabel: string;
  toLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type HourCountdownFieldErrors = {
  form?: string;
  fromIsoLocal?: string;
  toIsoLocal?: string;
};

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function toDatetimeLocalValue(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

/** From = now; To blank until the user picks a target. */
export function createEmptyInput(now = new Date()): HourCountdownInput {
  return {
    fromIsoLocal: toDatetimeLocalValue(now),
    toIsoLocal: '',
  };
}

export function createBlankInput(): HourCountdownInput {
  return {
    fromIsoLocal: '',
    toIsoLocal: '',
  };
}
