/**
 * Age ↔ Birthday two-way calculator.
 * Feb 29 anniversary in non-leap years → March 1 (same as Age Calculator).
 * Month-end clamp when subtracting months (e.g. Mar 31 − 1 month → Feb 28/29).
 */

import { localTodayIso } from '../age/types';

export type CalcMode = 'ageToBirthday' | 'birthdayToAge';

export interface AgeToBirthdayInput {
  mode: CalcMode;
  years: string;
  months: string;
  days: string;
  referenceDate: string;
  dateOfBirth: string;
  countHoursMinutes: boolean;
  birthTime: string;
  referenceTime: string;
}

export interface AgeBreakdown {
  years: number;
  months: number;
  days: number;
  hours: number | null;
  minutes: number | null;
}

export interface AgeToBirthdayResult {
  mode: CalcMode;
  dateOfBirthIso: string;
  dateOfBirthLabel: string;
  dateOfBirthWeekday: string;
  referenceDateIso: string;
  referenceDateLabel: string;
  age: AgeBreakdown;
  ageLabel: string;
  totalDays: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalMonths: number;
  nextBirthdayIso: string | null;
  nextBirthdayLabel: string | null;
  nextBirthdayWeekday: string | null;
  daysUntilBirthday: number | null;
  primaryLabel: string;
  primaryValue: string;
  breakdown: string;
  summaryText: string;
}

export interface AgeToBirthdayFieldErrors {
  form?: string;
  years?: string;
  months?: string;
  days?: string;
  referenceDate?: string;
  dateOfBirth?: string;
  birthTime?: string;
  referenceTime?: string;
}

export const MODEL_NOTE =
  'Calendar years/months/days (not days÷365). Feb 29 birthdays use March 1 in non-leap years. Subtracting months clamps to the last valid day of the target month (e.g. Mar 31 − 1 month → Feb 28/29). Hours/minutes need both birth and reference times.';

export const DISCLAIMER =
  'Educational calendar calculator only—not legal age verification or official vital records.';

export const GUIDANCE_NOTE =
  'Convert age to a date of birth, or date of birth to exact age, using a configurable reference date (defaults to today).';

export { localTodayIso };

export function createDefaultInput(
  referenceDate = localTodayIso(),
): AgeToBirthdayInput {
  return {
    mode: 'birthdayToAge',
    years: '',
    months: '',
    days: '',
    referenceDate,
    dateOfBirth: '2000-01-15',
    countHoursMinutes: false,
    birthTime: '00:00',
    referenceTime: '12:00',
  };
}

export function createBlankInput(
  referenceDate = localTodayIso(),
): AgeToBirthdayInput {
  return {
    mode: 'birthdayToAge',
    years: '',
    months: '',
    days: '',
    referenceDate,
    dateOfBirth: '',
    countHoursMinutes: false,
    birthTime: '',
    referenceTime: '',
  };
}

export const MODE_LABEL: Record<CalcMode, string> = {
  ageToBirthday: 'Age → Birthday',
  birthdayToAge: 'Birthday → Age',
};
