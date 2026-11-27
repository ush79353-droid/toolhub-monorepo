/** Adjusted Age Calculator — preterm corrected age (educational). */

export type Method = 'gestational' | 'dueDate';

export interface AdjustedAgeInput {
  currentDate: string;
  birthDate: string;
  method: Method;
  gestationalWeeks: number | null;
  gestationalDays: number | null;
  dueDate: string;
}

export interface AdjustedAgeResult {
  chronologicalDays: number;
  chronologicalMonths: number;
  chronologicalDaysRemainder: number;
  adjustedDays: number;
  adjustedWeeks: number;
  adjustedDaysRemainder: number;
  daysEarly: number;
  dueDateIso: string;
  adjusted18MonthsIso: string;
  adjusted22MonthsIso: string;
  formattedChronological: string;
  formattedAdjusted: string;
  formattedDueDate: string;
  formatted18: string;
  formatted22: string;
  explanation: string;
  disclaimer: string;
  sourceNote: string;
}

export type AdjustedAgeFieldErrors = {
  form?: string;
  currentDate?: string;
  birthDate?: string;
  gestationalWeeks?: string;
  gestationalDays?: string;
  dueDate?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultInput(): AdjustedAgeInput {
  return {
    currentDate: localTodayIso(),
    birthDate: '',
    method: 'gestational',
    gestationalWeeks: null,
    gestationalDays: 0,
    dueDate: '',
  };
}

export function createEmptyInput(): AdjustedAgeInput {
  return createDefaultInput();
}

export function inputsEqual(a: AdjustedAgeInput, b: AdjustedAgeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
