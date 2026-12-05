/**
 * Easter Calculator — Western Gregorian computus (Meeus/Jones/Butcher).
 * Not Orthodox Easter; ecclesiastical Paschal Full Moon, not astronomical.
 */

export const MODEL_NOTE =
  'Western Gregorian Easter Sunday via the Meeus/Jones/Butcher computus. Paschal Full Moon is the ecclesiastical date (Easter − (ℓ+1) days from the same algorithm)—not an astronomical full moon. Orthodox Easter may differ.';

export const DISCLAIMER =
  'Educational calendar helper for Western Gregorian Easter only—not a liturgical authority or Orthodox Easter calculator.';

export const GUIDANCE_NOTE =
  'Enter a Gregorian calendar year. Easter Sunday and the ecclesiastical Paschal Full Moon update automatically.';

/** Inclusive Gregorian year range for educational use. */
export const MIN_YEAR = 1583;
export const MAX_YEAR = 4099;

export interface EasterInput {
  year: string;
}

export interface EasterDateParts {
  year: number;
  month: number; // 1–12
  day: number;
  iso: string;
}

export interface EasterYearRow {
  year: number;
  paschalFullMoon: EasterDateParts;
  easterSunday: EasterDateParts;
  paschalLabel: string;
  easterLabel: string;
}

export interface EasterResult {
  year: number;
  easter: EasterDateParts;
  paschalFullMoon: EasterDateParts;
  easterLabel: string;
  paschalLabel: string;
  weekdayLabel: string;
  daysUntil: number | null;
  daysUntilLabel: string | null;
  nextTenYears: EasterYearRow[];
  modelNote: string;
  disclaimer: string;
}

export type EasterFieldErrors = {
  form?: string;
  year?: string;
};

export function currentLocalYear(): number {
  return new Date().getFullYear();
}

export function createEmptyInput(year = currentLocalYear()): EasterInput {
  return { year: String(year) };
}

export function createBlankInput(): EasterInput {
  return { year: '' };
}
