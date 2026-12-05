/**
 * Date of Birth Calculator — age from DOB, or estimated DOB from age + reference date.
 * Calendar Y/M/D via exact-age borrow; totals use date-only day counts (hours = days×24).
 */

export type AgeUnit = 'years' | 'months' | 'weeks' | 'days';

export type CalculationMode = 'age' | 'birth-date-estimate';

export const AGE_UNIT_OPTIONS: readonly { value: AgeUnit; label: string }[] = [
  { value: 'years', label: 'yrs' },
  { value: 'months', label: 'mos' },
  { value: 'weeks', label: 'wks' },
  { value: 'days', label: 'days' },
];

export const MODEL_NOTE =
  'Exact age uses calendar years/months/days (exact-age borrow). Estimated DOB subtracts age from the On date (years→months→days for combined ages; single-unit modes use calendar clamp or day/week subtraction). Hours/minutes = total days × 24 / 1440 (date-only; no DST). Age in complete years alone cannot recover an exact birthday—estimates are labelled as such.';

export const DISCLAIMER =
  'Educational calendar helper only—not legal age verification, vital-records proof, or medical advice.';

export interface DateOfBirthInput {
  referenceDate: string;
  dateOfBirth: string;
  age: string;
  ageUnit: AgeUnit;
  countHoursAndMinutes: boolean;
}

export interface ExactAgeParts {
  years: number;
  months: number;
  days: number;
}

export interface DateOfBirthResult {
  mode: CalculationMode;
  exactAge: ExactAgeParts;
  formattedAge: string;
  totalDays: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalHours: number | null;
  totalMinutes: number | null;
  countHoursAndMinutes: boolean;
  referenceDateIso: string;
  referenceDateLabel: string;
  dateOfBirthIso: string | null;
  dateOfBirthLabel: string | null;
  estimatedDateOfBirthIso: string | null;
  estimatedDateOfBirthLabel: string | null;
  ageValue: number | null;
  ageUnit: AgeUnit | null;
  ageLabel: string | null;
  isEstimated: boolean;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DateOfBirthFieldErrors = {
  form?: string;
  referenceDate?: string;
  dateOfBirth?: string;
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
): DateOfBirthInput {
  return {
    referenceDate,
    dateOfBirth: '',
    age: '',
    ageUnit: 'years',
    countHoursAndMinutes: false,
  };
}

export function createBlankInput(): DateOfBirthInput {
  return {
    referenceDate: '',
    dateOfBirth: '',
    age: '',
    ageUnit: 'years',
    countHoursAndMinutes: false,
  };
}
