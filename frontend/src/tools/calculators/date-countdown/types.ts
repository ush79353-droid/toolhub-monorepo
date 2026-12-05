/**
 * Date Countdown Calculator — From/To local datetime with calendar Y/M/D + clock H/M/S.
 */

export const MODEL_NOTE =
  'Difference uses local wall-clock timestamps (DST affects elapsed ms). Years/months/calendar days use Omega calendar exact-age borrow (not fixed 30-day months). Days/hours/minutes/seconds in the primary countdown come from the absolute millisecond span. Past targets show elapsed duration.';

export const DISCLAIMER =
  'Educational date countdown helper only—not a calendar sync, alarm, or scheduling service.';

export interface DateCountdownInput {
  /** datetime-local: YYYY-MM-DDTHH:mm[:ss] */
  fromIsoLocal: string;
  toIsoLocal: string;
}

export interface DateCountdownResult {
  isValid: boolean;
  isPast: boolean;
  isZero: boolean;
  totalMilliseconds: number;
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
  /** Timestamp whole days. */
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  weeks: number;
  remainingDaysAfterWeeks: number;
  years: number;
  months: number;
  calendarDays: number;
  formattedResult: string;
  fromLabel: string;
  toLabel: string;
  statusLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DateCountdownFieldErrors = {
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

export function createEmptyInput(now = new Date()): DateCountdownInput {
  return {
    fromIsoLocal: toDatetimeLocalValue(now),
    toIsoLocal: '',
  };
}

export function createBlankInput(): DateCountdownInput {
  return {
    fromIsoLocal: '',
    toIsoLocal: '',
  };
}
