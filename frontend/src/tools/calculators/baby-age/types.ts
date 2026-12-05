/**
 * Baby Age Calculator — chronological age from birthdate + monthly milestone calendar.
 * Month milestones clamp to month-end when the birth day does not exist (e.g. Jan 31 → Feb 28/29).
 */

export type MilestoneStatus = 'completed' | 'today' | 'upcoming';

export const MODEL_NOTE =
  'Exact age uses calendar years/months/days (shared Age Calculator engine). Total weeks = ⌊days÷7⌋. Decimal months/weeks are approximations (days÷30.4375 and days÷7). Monthly calendar dates clamp to the last day of the month when the birth day overflows (Jan 31 → Feb 28/29). Developmental notes are educational only—not medical advice.';

export const DISCLAIMER =
  'Educational age tracker only. Milestone ages are general references; discuss concerns with a pediatrician. Not a diagnosis tool.';

export interface BabyAgeInput {
  birthDate: string;
  detailsOpen: boolean;
  calendarOpen: boolean;
}

export interface BabyMilestone {
  month: number;
  dateIso: string;
  dateLabel: string;
  status: MilestoneStatus;
  daysUntil: number | null;
}

export interface BabyAgeResult {
  birthDateLabel: string;
  referenceDateLabel: string;
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  ageInMonthsDecimal: number;
  ageInWeeksDecimal: number;
  nextMonthMilestoneDate: string;
  nextMonthMilestoneLabel: string;
  nextMonthNumber: number;
  daysUntilNextMonth: number;
  nextBirthdayIso: string;
  nextBirthdayLabel: string;
  daysUntilNextBirthday: number;
  isTodayBirthday: boolean;
  isBornToday: boolean;
  isMonthMilestoneToday: boolean;
  statusMessage: string;
  dayMilestones: { label: string; days: number; daysRemaining: number }[];
  monthCalendar: BabyMilestone[];
  modelNote: string;
  disclaimer: string;
}

export type BabyAgeFieldErrors = {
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

export function createEmptyInput(): BabyAgeInput {
  return {
    birthDate: '2025-10-10',
    detailsOpen: true,
    calendarOpen: true,
  };
}

export function createBlankInput(): BabyAgeInput {
  return {
    birthDate: '',
    detailsOpen: true,
    calendarOpen: false,
  };
}
