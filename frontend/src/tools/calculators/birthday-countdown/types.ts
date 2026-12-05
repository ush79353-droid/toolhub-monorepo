/**
 * Birthday Countdown — remaining wall-clock time From → To (local datetime).
 * Recurring next-birthday helper uses Birthday Calculator Feb 29 → Feb 28 policy.
 */

export const MODEL_NOTE =
  'Countdown = target local datetime − from local datetime (wall-clock timestamps; DST shifts affect elapsed ms). Live mode advances From with the clock. Next-birthday helper uses Birthday Calculator anniversary policy (Feb 29 → Feb 28 in non-leap years). Custom To dates are never auto-rewritten.';

export const DISCLAIMER =
  'Educational countdown helper only—not a calendar sync, notification, or medical service.';

export interface BirthdayCountdownInput {
  /** datetime-local: YYYY-MM-DDTHH:mm[:ss] */
  fromIsoLocal: string;
  toIsoLocal: string;
  /** When true, From tracks the live clock each tick. */
  fromFollowsNow: boolean;
}

export interface BirthdayCountdownResult {
  totalMilliseconds: number;
  totalSeconds: number;
  totalDays: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
  isValid: boolean;
  formattedCountdown: string;
  statusMessage: string;
  fromLabel: string;
  toLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type BirthdayCountdownFieldErrors = {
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

/** To is filled by the calculator via getNextBirthday (Feb 29→28). */
export function createDefaultInput(now = new Date()): BirthdayCountdownInput {
  return {
    fromIsoLocal: toDatetimeLocalValue(now),
    toIsoLocal: '',
    fromFollowsNow: true,
  };
}

export function createEmptyInput(): BirthdayCountdownInput {
  return {
    fromIsoLocal: '',
    toIsoLocal: '',
    fromFollowsNow: false,
  };
}

export function createBlankInput(): BirthdayCountdownInput {
  return {
    fromIsoLocal: '',
    toIsoLocal: '',
    fromFollowsNow: false,
  };
}
