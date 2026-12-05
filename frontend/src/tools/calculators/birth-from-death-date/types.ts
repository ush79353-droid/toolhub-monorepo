/**
 * Birth From Death Date — estimate DOB by subtracting age from death date.
 * Years/months use calendar arithmetic (month-end clamp); days use elapsed days.
 * Completed-year ages alone are approximate (labelled estimated).
 */

export const MODEL_NOTE =
  'Estimated birth date = death date minus age. Years and months use calendar arithmetic with month-end clamp (same helpers as Omega Calendar/Date tools). Days subtract exact elapsed calendar days. Age in completed years alone cannot recover an exact historical DOB—results are labelled estimated. Feb 29 / leap years follow Gregorian calendar lengths.';

export const DISCLAIMER =
  'Educational date helper only—not genealogical proof, vital-records verification, or legal evidence of birth.';

export type AgeUnit = 'years' | 'months' | 'days';

export const AGE_UNIT_OPTIONS: readonly { value: AgeUnit; label: string }[] = [
  { value: 'years', label: 'Years' },
  { value: 'months', label: 'Months' },
  { value: 'days', label: 'Days' },
];

export interface BirthFromDeathInput {
  deathDate: string;
  age: string;
  ageUnit: AgeUnit;
}

export interface BirthFromDeathResult {
  birthDateIso: string;
  birthDateLabel: string;
  deathDateIso: string;
  deathDateLabel: string;
  ageValue: number;
  ageUnit: AgeUnit;
  ageLabel: string;
  isEstimated: boolean;
  calculationLabel: string;
  ageInDays: number;
  ageInYearsApprox: number;
  modelNote: string;
  disclaimer: string;
}

export type BirthFromDeathFieldErrors = {
  form?: string;
  deathDate?: string;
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
  deathDate = localTodayIso()
): BirthFromDeathInput {
  return {
    deathDate,
    age: '',
    ageUnit: 'years',
  };
}

export function createBlankInput(): BirthFromDeathInput {
  return {
    deathDate: '',
    age: '',
    ageUnit: 'years',
  };
}
