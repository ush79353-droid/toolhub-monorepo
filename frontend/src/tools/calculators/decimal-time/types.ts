/**
 * Decimal Time Converter — clock HMS → decimal hours / minutes / total seconds.
 * Integer total seconds is the source of truth; display rounding is separate.
 */

export const MODEL_NOTE =
  'Decimal hours = totalSeconds ÷ 3600. Decimal minutes = totalSeconds ÷ 60. Decimal seconds = totalSeconds. Fractional hour = M/60 + S/3600; fractional minute = S/60.';

export const DISCLAIMER =
  'Educational conversion helper only—not payroll, billing, or historical French decimal-timekeeping software.';

/** Default display precision for rounded decimal hours/minutes. */
export const DISPLAY_PRECISION = 3;

export interface DecimalTimeInput {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface DecimalTimeResult {
  isValid: true;
  totalSeconds: number;
  decimalHours: number;
  decimalMinutes: number;
  decimalSeconds: number;
  fractionalHour: number;
  fractionalMinute: number;
  formattedHours: string;
  formattedMinutes: string;
  formattedSeconds: string;
  formattedFractionalHour: string;
  formattedFractionalMinute: string;
  primaryLabel: string;
  steps: string[];
  modelNote: string;
  disclaimer: string;
}

export interface DecimalTimeFormInput {
  hours: string;
  minutes: string;
  seconds: string;
}

export type DecimalTimeFieldErrors = {
  form?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
};

/** Reload / defaults: all zeros per product brief. */
export function createEmptyInput(): DecimalTimeFormInput {
  return {
    hours: '0',
    minutes: '0',
    seconds: '0',
  };
}

export function createBlankInput(): DecimalTimeFormInput {
  return {
    hours: '',
    minutes: '',
    seconds: '',
  };
}
