/**
 * Wedding Countdown Calculator — From/To local datetime.
 * Primary units from absolute ms span (DST affects elapsed ms).
 */

export const MODEL_NOTE =
  'Wedding countdown uses local wall-clock timestamps. Days/hours/minutes/seconds come from the absolute millisecond span between From and To (DST transitions can change elapsed hours across a calendar day). Past wedding dates are labeled as already passed—not shown as future remaining time.';

export const DISCLAIMER =
  'Educational wedding countdown helper only—not a calendar sync, planning service, or legal marriage advice. Timeline checklists are optional planning ideas, not mandatory schedules.';

export interface WeddingCountdownInput {
  /** datetime-local: YYYY-MM-DDTHH:mm[:ss] */
  fromIsoLocal: string;
  toIsoLocal: string;
  /** When true, From advances with the live clock each second. */
  fromFollowsNow: boolean;
}

export interface WeddingCountdownResult {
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

export type WeddingCountdownFieldErrors = {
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

export function createEmptyInput(now = new Date()): WeddingCountdownInput {
  return {
    fromIsoLocal: toDatetimeLocalValue(now),
    toIsoLocal: '',
    fromFollowsNow: true,
  };
}

export function createBlankInput(): WeddingCountdownInput {
  return {
    fromIsoLocal: '',
    toIsoLocal: '',
    fromFollowsNow: false,
  };
}
