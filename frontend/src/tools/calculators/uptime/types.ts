/**
 * Uptime Calculator — availability % → daily/weekly/monthly/yearly durations.
 *
 * Periods (standardized): day 86,400s · week 604,800s · month 2,592,000s (30d) · year 31,536,000s (365d).
 */

export const MODEL_NOTE =
  'Downtime% = 100 − uptime%. Duration = period seconds × (uptime/100) or × (1 − uptime/100). Month = 30 days; year = 365 days (leap years have 366).';

export const DISCLAIMER =
  'Planning estimate from a constant availability percentage. Real outages are uneven; calendar months and leap years differ from the 30-day / 365-day conventions used here.';

export const GUIDANCE_NOTE =
  'Enter an availability percentage (0–100), choose Downtime or Uptime display, and review daily through yearly periods. Default: 99.9% with downtime shown.';

export const SECONDS_PER_DAY = 86_400;
export const SECONDS_PER_WEEK = 604_800;
export const SECONDS_PER_MONTH = 2_592_000; // 30 × 86,400
export const SECONDS_PER_YEAR = 31_536_000; // 365 × 86,400

export type DisplayMode = 'downtime' | 'uptime';

export interface UptimeInput {
  uptimePercent: string;
  displayMode: DisplayMode;
}

export interface PeriodBreakdown {
  totalSeconds: number;
  uptimeSeconds: number;
  downtimeSeconds: number;
  /** Fields for the active display mode */
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  displayPrimary: string;
  displaySecondary: string;
  displayCombined: string;
}

export interface UptimeResult {
  uptimePercent: number;
  downtimePercent: number;
  displayMode: DisplayMode;
  daily: PeriodBreakdown;
  weekly: PeriodBreakdown;
  monthly: PeriodBreakdown;
  yearly: PeriodBreakdown;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type UpFieldErrors = {
  form?: string;
  uptimePercent?: string;
};

export function createEmptyInput(): UptimeInput {
  return {
    uptimePercent: '99.9',
    displayMode: 'downtime',
  };
}

export function createBlankInput(): UptimeInput {
  return {
    uptimePercent: '',
    displayMode: 'downtime',
  };
}
