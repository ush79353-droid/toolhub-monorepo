/**
 * Birth Year Calculator — estimate birth year from age + reference date.
 * Years mode uses before / on-or-after birthday relation.
 * Months convert to completed years (approx). Days subtract calendar days.
 */

export const MODEL_NOTE =
  'Years mode: on/after birthday → year − age; before birthday → year − age − 1. Months mode uses floor(months÷12) as completed years plus the same relation (approximate). Days mode subtracts elapsed calendar days from the reference date and returns that date’s year (birthday radios do not apply). Age + date alone cannot recover an exact birth date.';

export const DISCLAIMER =
  'Educational estimator only—not genealogical proof or vital-records verification.';

export type BirthdateRelation = 'before-birthday' | 'on-or-after-birthday';

export type BirthYearAgeUnit = 'years' | 'months' | 'days';

export const AGE_UNIT_OPTIONS: readonly {
  value: BirthYearAgeUnit;
  label: string;
}[] = [
  { value: 'years', label: 'Years' },
  { value: 'months', label: 'Months' },
  { value: 'days', label: 'Days' },
];

export interface BirthYearInput {
  referenceDate: string;
  age: string;
  ageUnit: BirthYearAgeUnit;
  birthdayRelation: BirthdateRelation;
}

export interface BirthYearResult {
  birthYear: number;
  referenceYear: number;
  referenceDateIso: string;
  referenceDateLabel: string;
  ageValue: number;
  ageUnit: BirthYearAgeUnit;
  ageLabel: string;
  birthdayRelation: BirthdateRelation;
  relationLabel: string;
  methodLabel: string;
  isApproximate: boolean;
  estimatedBirthDateIso: string | null;
  modelNote: string;
  disclaimer: string;
}

export type BirthYearFieldErrors = {
  form?: string;
  referenceDate?: string;
  age?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  referenceDate = localTodayIso()
): BirthYearInput {
  return {
    referenceDate,
    age: '',
    ageUnit: 'years',
    birthdayRelation: 'on-or-after-birthday',
  };
}

export function createBlankInput(): BirthYearInput {
  return {
    referenceDate: '',
    age: '',
    ageUnit: 'years',
    birthdayRelation: 'on-or-after-birthday',
  };
}
