/**
 * Subtract Time Calculator — duration difference (Time1 − Time2) via integer seconds.
 * Not clock times; hours may exceed 24; negative differences keep an explicit sign.
 */

export const MODEL_NOTE =
  'Each duration converts to integer seconds (h×3600 + m×60 + s). Difference D = T₁ − T₂. Absolute |D| normalizes to hours (≥0), minutes 0–59, and seconds 0–59. A leading minus means Time 2 is longer than Time 1. Minutes and seconds inputs must be 0–59; hours are non-negative and unbounded.';

export const DISCLAIMER =
  'Duration subtraction only—not a clock, schedule, or payroll tool. It does not apply time zones or calendars.';

export interface TimeInput {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface SubtractTimeInput {
  t1Hours: string;
  t1Minutes: string;
  t1Seconds: string;
  t2Hours: string;
  t2Minutes: string;
  t2Seconds: string;
}

export interface TimeDifferenceResult {
  totalSeconds: number;
  absSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  isNegative: boolean;
  formatted: string;
  formattedCompact: string;
  totalMinutesAbs: number;
  totalHoursAbs: number;
  time1Label: string;
  time2Label: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type SubtractTimeFieldErrors = {
  form?: string;
  t1Hours?: string;
  t1Minutes?: string;
  t1Seconds?: string;
  t2Hours?: string;
  t2Minutes?: string;
  t2Seconds?: string;
};

/** Reload default — worked educational example (1h20m30s − 0h35m45s). */
export function createEmptyInput(): SubtractTimeInput {
  return {
    t1Hours: '1',
    t1Minutes: '20',
    t1Seconds: '30',
    t2Hours: '0',
    t2Minutes: '35',
    t2Seconds: '45',
  };
}

export function createBlankInput(): SubtractTimeInput {
  return {
    t1Hours: '',
    t1Minutes: '',
    t1Seconds: '',
    t2Hours: '',
    t2Minutes: '',
    t2Seconds: '',
  };
}
