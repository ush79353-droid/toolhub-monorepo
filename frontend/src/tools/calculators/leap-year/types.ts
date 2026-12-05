/**
 * Gregorian leap-year checker + inclusive year-range listing.
 * Century years leap only when divisible by 400.
 */

export const MIN_YEAR = 1;
export const MAX_YEAR = 9999;
/** Cap rendered leap-year list size for huge ranges; count stays exact. */
export const MAX_LISTED_LEAP_YEARS = 400;

export const MODEL_NOTE =
  'Gregorian rule: leap if divisible by 400, or divisible by 4 but not by 100. Leap years have 366 days (February 29); common years have 365 (February 28). Range counts are inclusive of both endpoints.';

export const DISCLAIMER =
  'Educational Gregorian calendar helper only—not astronomical ephemeris or legal calendar advice.';

export interface LeapYearInput {
  checkOpen: boolean;
  rangeOpen: boolean;
  year: string;
  startYear: string;
  endYear: string;
}

export interface LeapYearSingleResult {
  year: number;
  isLeapYear: boolean;
  statusLabel: string;
  daysInYear: number;
  februaryDays: number;
  nextLeapYear: number;
}

export interface LeapYearRangeResult {
  startYear: number;
  endYear: number;
  leapYears: number[];
  totalLeapYears: number;
  commonYears: number;
  listTruncated: boolean;
}

export interface LeapYearResult {
  single: LeapYearSingleResult | null;
  range: LeapYearRangeResult | null;
  modelNote: string;
  disclaimer: string;
}

export type LeapYearFieldErrors = {
  form?: string;
  year?: string;
  startYear?: string;
  endYear?: string;
  range?: string;
};

export function createEmptyInput(): LeapYearInput {
  return {
    checkOpen: true,
    rangeOpen: true,
    year: '',
    startYear: '',
    endYear: '',
  };
}

export function createBlankInput(): LeapYearInput {
  return createEmptyInput();
}
