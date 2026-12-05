/**
 * Elapsed Time Calculator — duration HMS and clock 12/24 modes.
 * Overnight: when end seconds < start seconds, add 86,400.
 */

export type ClockFormat = '12-hour' | '24-hour';
export type AmPm = 'AM' | 'PM';

export const MODEL_NOTE =
  'Duration = end − start in seconds from midnight (clock) or absolute HMS. If end is earlier than start, add 86,400 s (next day). Identical times → 0. Not timezone-aware.';

export const DISCLAIMER =
  'Educational elapsed-time helper only—not payroll, timesheet, or scheduling software.';

export interface TimeInput {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface ClockTimeInput {
  hours: number;
  minutes: number;
  seconds: number;
  period?: AmPm;
}

export interface ElapsedTimeResult {
  isValid: true;
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  overnight: boolean;
  primaryLabel: string;
  steps: string[];
}

/** Card 1 — plain HMS duration (hours unrestricted non-negative). */
export interface DurationFormInput {
  startHours: string;
  startMinutes: string;
  startSeconds: string;
  endHours: string;
  endMinutes: string;
  endSeconds: string;
}

/** Card 2 — clock with format. */
export interface ClockFormInput {
  format: ClockFormat;
  startHour: string;
  startMinute: string;
  startSecond: string;
  startPeriod: AmPm;
  endHour: string;
  endMinute: string;
  endSecond: string;
  endPeriod: AmPm;
}

export type DurationFieldErrors = {
  form?: string;
  startHours?: string;
  startMinutes?: string;
  startSeconds?: string;
  endHours?: string;
  endMinutes?: string;
  endSeconds?: string;
};

export type ClockFieldErrors = {
  form?: string;
  startHour?: string;
  startMinute?: string;
  startSecond?: string;
  endHour?: string;
  endMinute?: string;
  endSecond?: string;
};

/** Defaults: brief Example 1 — 08:15:20 → 13:45:50. */
export function createEmptyDurationInput(): DurationFormInput {
  return {
    startHours: '8',
    startMinutes: '15',
    startSeconds: '20',
    endHours: '13',
    endMinutes: '45',
    endSeconds: '50',
  };
}

export function createBlankDurationInput(): DurationFormInput {
  return {
    startHours: '',
    startMinutes: '',
    startSeconds: '',
    endHours: '',
    endMinutes: '',
    endSeconds: '',
  };
}

/** Defaults: 8:15:20 AM → 1:45:50 PM (same span in 12-hour). */
export function createEmptyClockInput(): ClockFormInput {
  return {
    format: '12-hour',
    startHour: '8',
    startMinute: '15',
    startSecond: '20',
    startPeriod: 'AM',
    endHour: '1',
    endMinute: '45',
    endSecond: '50',
    endPeriod: 'PM',
  };
}

export function createBlankClockInput(): ClockFormInput {
  return {
    format: '12-hour',
    startHour: '',
    startMinute: '0',
    startSecond: '0',
    startPeriod: 'AM',
    endHour: '',
    endMinute: '0',
    endSecond: '0',
    endPeriod: 'AM',
  };
}
