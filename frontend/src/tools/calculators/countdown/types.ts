/**
 * Countdown Calculator — wall-clock difference From → To (local datetime).
 */

export const MODEL_NOTE =
  'Countdown = target local datetime − from local datetime (wall-clock timestamps; DST shifts affect elapsed milliseconds). Components are whole days/hours/minutes/seconds; totals include fractional hours/minutes/seconds.';

export const DISCLAIMER =
  'Educational countdown helper only—not a calendar sync, alarm, or notification service.';

export interface CountdownInput {
  /** datetime-local: YYYY-MM-DDTHH:mm[:ss] */
  fromIsoLocal: string;
  toIsoLocal: string;
}

export interface CountdownResult {
  totalMilliseconds: number;
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isZero: boolean;
  isValid: boolean;
  formattedCountdown: string;
  fromLabel: string;
  toLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type CountdownFieldErrors = {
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
export function createEmptyInput(now = new Date()): CountdownInput {
  return {
    fromIsoLocal: toDatetimeLocalValue(now),
    toIsoLocal: '',
  };
}

export function createBlankInput(): CountdownInput {
  return {
    fromIsoLocal: '',
    toIsoLocal: '',
  };
}
