/**
 * Retirement Countdown Calculator — From/To local datetime.
 * Calendar Y/M/D via Omega exact-age; clock D/H/M/S from ms span.
 */

export const MODEL_NOTE =
  'Retirement countdown uses local wall-clock timestamps. Years/months/calendar days use Omega calendar exact-age borrow (not fixed 30-day months). Days/hours/minutes/seconds come from the absolute millisecond span. Past retirement dates show an arrived message instead of a future countdown.';

export const DISCLAIMER =
  'Educational retirement timeline helper only—not financial, tax, pension, or investment advice.';

export interface RetirementCountdownInput {
  /** datetime-local: YYYY-MM-DDTHH:mm[:ss] */
  fromIsoLocal: string;
  toIsoLocal: string;
  /** When true, From advances with the live clock each second. */
  fromFollowsNow: boolean;
}

export interface RetirementCountdownResult {
  isValid: boolean;
  isPast: boolean;
  isZero: boolean;
  totalMilliseconds: number;
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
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

export type RetirementCountdownFieldErrors = {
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

export function createEmptyInput(now = new Date()): RetirementCountdownInput {
  return {
    fromIsoLocal: toDatetimeLocalValue(now),
    toIsoLocal: '',
    fromFollowsNow: true,
  };
}

export function createBlankInput(): RetirementCountdownInput {
  return {
    fromIsoLocal: '',
    toIsoLocal: '',
    fromFollowsNow: false,
  };
}
