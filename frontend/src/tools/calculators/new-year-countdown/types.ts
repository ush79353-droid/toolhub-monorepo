/**
 * New Year Countdown Calculator — From local datetime → next Jan 1 00:00:00 local.
 * Live D/H/M/S from absolute millisecond span (DST-aware).
 */

export const MODEL_NOTE =
  'New Year countdown uses local wall-clock timestamps. The target is the next January 1 at 00:00:00 in your local timezone (never a hardcoded year). Days/hours/minutes/seconds come from the absolute millisecond span (DST transitions can change elapsed hours across a calendar day).';

export const DISCLAIMER =
  'Educational New Year countdown helper only—not a calendar sync, alarm, or official time service.';

export const CELEBRATION_MESSAGE =
  'Happy New Year! Wishing you a wonderful year ahead!';

export interface NewYearCountdownInput {
  /** datetime-local: YYYY-MM-DDTHH:mm[:ss] */
  fromIsoLocal: string;
  /** When true, From advances with the live clock each second. */
  fromFollowsNow: boolean;
}

export interface NewYearCountdownResult {
  isValid: boolean;
  isCelebration: boolean;
  isZero: boolean;
  totalMilliseconds: number;
  totalSeconds: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetYear: number;
  targetLabel: string;
  fromLabel: string;
  timezoneLabel: string;
  formattedResult: string;
  statusLabel: string;
  celebrationMessage: string;
  modelNote: string;
  disclaimer: string;
}

export type NewYearCountdownFieldErrors = {
  form?: string;
  fromIsoLocal?: string;
};

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function toDatetimeLocalValue(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

export function createEmptyInput(now = new Date()): NewYearCountdownInput {
  return {
    fromIsoLocal: toDatetimeLocalValue(now),
    fromFollowsNow: true,
  };
}

export function createBlankInput(): NewYearCountdownInput {
  return {
    fromIsoLocal: '',
    fromFollowsNow: false,
  };
}
