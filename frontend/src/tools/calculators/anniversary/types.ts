/**
 * Anniversary Calculator — elapsed time since a date, next annual occurrence, milestones.
 * Feb 29 anniversaries use March 1 in non-leap years (same convention as Age Calculator).
 */

export type AnniversaryType =
  | 'wedding'
  | 'relationship'
  | 'work'
  | 'business'
  | 'other';

export const ANNIVERSARY_TYPE_OPTIONS: readonly {
  value: AnniversaryType;
  label: string;
}[] = [
  { value: 'wedding', label: 'Wedding anniversary' },
  { value: 'relationship', label: 'Relationship anniversary' },
  { value: 'work', label: 'Work anniversary' },
  { value: 'business', label: 'Business anniversary' },
  { value: 'other', label: 'Other anniversary' },
] as const;

export const MILESTONE_YEARS = [
  1, 2, 5, 10, 15, 20, 25, 30, 40, 50, 60, 70,
] as const;

export const MODEL_NOTE =
  'Elapsed Y/M/D and next-anniversary dates use calendar arithmetic (shared with the Age Calculator). Feb 29 original dates are observed on March 1 in non-leap years. Traditional/modern gift labels are a common English-language guide—not a universal cultural standard.';

export const DISCLAIMER =
  'Educational anniversary planner only—not legal proof of marriage or employment tenure.';

export interface AnniversaryInput {
  anniversaryDate: string;
  anniversaryType: AnniversaryType;
  isWeddingDate: boolean;
  detailsOpen: boolean;
  giftsOpen: boolean;
}

export interface AnniversaryMilestone {
  yearNumber: number;
  isoDate: string;
  label: string;
  daysUntil: number | null;
  completed: boolean;
  traditionalGift: string;
  modernGift: string;
}

export interface AnniversaryResult {
  anniversaryDateLabel: string;
  asOfDateLabel: string;
  yearsCompleted: number;
  monthsCompleted: number;
  daysCompleted: number;
  totalDaysElapsed: number | null;
  currentAnniversaryNumber: number;
  lastAnniversaryIso: string | null;
  lastAnniversaryLabel: string | null;
  daysSinceLastAnniversary: number | null;
  nextAnniversaryIso: string;
  nextAnniversaryLabel: string;
  nextAnniversaryNumber: number;
  daysUntilNextAnniversary: number;
  nextAnniversaryWeekday: string;
  isTodayAnniversary: boolean;
  isFutureStart: boolean;
  statusMessage: string;
  traditionalGiftNext: string | null;
  modernGiftNext: string | null;
  milestones: AnniversaryMilestone[];
  anniversaryType: AnniversaryType;
  isWeddingContext: boolean;
  modelNote: string;
  disclaimer: string;
}

export type AnniversaryFieldErrors = {
  anniversaryDate?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(): AnniversaryInput {
  return {
    anniversaryDate: '2020-06-15',
    anniversaryType: 'wedding',
    isWeddingDate: true,
    detailsOpen: true,
    giftsOpen: false,
  };
}

export function createBlankInput(): AnniversaryInput {
  return {
    anniversaryDate: '',
    anniversaryType: 'other',
    isWeddingDate: false,
    detailsOpen: true,
    giftsOpen: false,
  };
}
