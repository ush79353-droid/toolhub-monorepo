/**
 * Age Difference Calculator — gap between two people via ages, DOBs, or birth years.
 * DOB method is calendar-exact; year-only is approximate; age method matches input precision.
 */

export type AgeDifferenceMethod = 'age' | 'date-of-birth' | 'birth-year';

export type PersonKey = 'person1' | 'person2' | 'same';

export type DifferencePrecision = 'exact' | 'year' | 'month' | 'day' | 'duration';

export const MODEL_NOTE =
  'Date-of-birth mode uses calendar arithmetic (same day-borrow engine as the Age Calculator). Birth-year mode is an approximate whole-year gap only. Age mode subtracts the durations you enter and is exact only to that precision (day borrow uses 30-day months because ages are not calendar-anchored). Total days/hours appear only for DOB mode.';

export const DISCLAIMER =
  'Educational age-gap estimator only—not relationship advice, legal age verification, or a substitute for vital records.';

export interface AgeDifferenceInput {
  method: AgeDifferenceMethod;
  // age method
  p1Years: string;
  p1Months: string;
  p1Days: string;
  p2Years: string;
  p2Months: string;
  p2Days: string;
  // DOB
  p1BirthDate: string;
  p2BirthDate: string;
  // birth year
  p1BirthYear: string;
  p2BirthYear: string;
  detailsOpen: boolean;
}

export interface CalendarDifference {
  years: number;
  months: number;
  days: number;
}

export interface AgeDifferenceResult {
  difference: CalendarDifference;
  totalMonths: number;
  totalDays: number | null;
  totalWeeks: number | null;
  weekRemainderDays: number | null;
  totalHours: number | null;
  totalMinutes: number | null;
  totalSeconds: number | null;
  olderPerson: PersonKey;
  youngerPerson: PersonKey;
  isExact: boolean;
  precision: DifferencePrecision;
  primaryLabel: string;
  explanation: string;
  method: AgeDifferenceMethod;
  person1Summary: string;
  person2Summary: string;
  modelNote: string;
  disclaimer: string;
}

export type AgeDifferenceFieldErrors = {
  form?: string;
  p1Years?: string;
  p1Months?: string;
  p1Days?: string;
  p2Years?: string;
  p2Months?: string;
  p2Days?: string;
  p1BirthDate?: string;
  p2BirthDate?: string;
  p1BirthYear?: string;
  p2BirthYear?: string;
};

export function createEmptyInput(): AgeDifferenceInput {
  return {
    method: 'age',
    p1Years: '30',
    p1Months: '0',
    p1Days: '0',
    p2Years: '25',
    p2Months: '0',
    p2Days: '0',
    p1BirthDate: '1995-06-15',
    p2BirthDate: '2000-09-20',
    p1BirthYear: '1995',
    p2BirthYear: '2000',
    detailsOpen: true,
  };
}

export function createBlankInput(): AgeDifferenceInput {
  return {
    method: 'age',
    p1Years: '',
    p1Months: '',
    p1Days: '',
    p2Years: '',
    p2Months: '',
    p2Days: '',
    p1BirthDate: '',
    p2BirthDate: '',
    p1BirthYear: '',
    p2BirthYear: '',
    detailsOpen: true,
  };
}
