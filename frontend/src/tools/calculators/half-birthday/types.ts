/**
 * Half Birthday Calculator — DOB + 6 calendar months (month-end clamp).
 * Next half / next birthday vs local today. Feb 29 birthdays → Feb 28 in non-leap years.
 */

export const MODEL_NOTE =
  'Half birthday = birth month/day advanced by six calendar months with end-of-month clamp (e.g. Aug 31 → Feb 28/29). Next half birthday is the next upcoming occurrence of that month/day vs today. Next birthday uses Feb 29 → Feb 28 in non-leap years.';

export const DISCLAIMER =
  'Educational calendar tool only—not legal age verification or official vital-records dating.';

export interface HalfBirthdayInput {
  birthDate: string;
}

export interface HalfBirthdayResult {
  birthDateIso: string;
  birthDateLabel: string;
  halfBirthdayMonth: number;
  halfBirthdayDay: number;
  nextHalfBirthdayIso: string;
  nextHalfBirthdayLabel: string;
  nextHalfBirthdayWeekday: string;
  daysUntilHalf: number;
  nextBirthdayIso: string;
  nextBirthdayLabel: string;
  nextBirthdayWeekday: string;
  daysUntilBirthday: number;
  contextualMessage: string;
  modelNote: string;
  disclaimer: string;
}

export type HalfBirthdayFieldErrors = {
  birthDate?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(): HalfBirthdayInput {
  return { birthDate: '' };
}

export function createBlankInput(): HalfBirthdayInput {
  return { birthDate: '' };
}
