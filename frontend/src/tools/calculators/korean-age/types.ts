/**
 * Traditional Korean age (세): calendar year − birth year + 1,
 * or international age + 1. Not South Korea’s legal age after June 2023.
 */

export type KoreanAgeMethod = 'birth-year' | 'current-age';

export const METHOD_OPTIONS: readonly {
  value: KoreanAgeMethod;
  label: string;
}[] = [
  { value: 'birth-year', label: 'Your year of birth' },
  { value: 'current-age', label: 'Your current age' },
];

export const MODEL_NOTE =
  'Traditional Korean age (세) uses calendar years: current year − birth year + 1, or international age + 1. Age increases on January 1, not on the birthday. South Korea adopted international age for most legal uses in June 2023—this result is cultural/educational, not official legal age.';

export const DISCLAIMER =
  'Educational traditional Korean age only—not legal, administrative, or immigration advice.';

export const MIN_YEAR = 1;
export const MAX_AGE = 150;
export const MAX_YEAR_AHEAD = 0;

export interface KoreanAgeInput {
  method: KoreanAgeMethod;
  methodOpen: boolean;
  currentYear: string;
  birthYear: string;
  currentAge: string;
}

export interface KoreanAgeResult {
  koreanAge: number;
  method: KoreanAgeMethod;
  currentYear: number;
  birthYear: number | null;
  currentAge: number | null;
  primaryLabel: string;
  formulaLine: string;
  modelNote: string;
  disclaimer: string;
}

export type KoreanAgeFieldErrors = {
  form?: string;
  currentYear?: string;
  birthYear?: string;
  currentAge?: string;
};

export function localCalendarYear(): number {
  return new Date().getFullYear();
}

export function createEmptyInput(
  year: number = localCalendarYear()
): KoreanAgeInput {
  return {
    method: 'birth-year',
    methodOpen: true,
    currentYear: String(year),
    birthYear: '',
    currentAge: '',
  };
}

export function createBlankInput(
  year: number = localCalendarYear()
): KoreanAgeInput {
  return createEmptyInput(year);
}
