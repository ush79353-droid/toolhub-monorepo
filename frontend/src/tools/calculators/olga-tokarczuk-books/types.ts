import { OLGA_BOOKS, type OlgaBook } from './books';

export type ReadingMode = 'everything' | 'few';
export type ReadingSpeed = 'slow' | 'average' | 'fast';
export type DurationUnit = 'days' | 'weeks';
export type SortOrder =
  | 'chronological'
  | 'shortest'
  | 'longest'
  | 'rating-high'
  | 'rating-low'
  | 'rating-high-alt';

export const SPEED_PPM: Record<ReadingSpeed, number> = {
  slow: 0.25,
  average: 0.5,
  fast: 0.75,
};

export const SORT_OPTIONS: ReadonlyArray<{ value: SortOrder; label: string }> =
  [
    { value: 'chronological', label: 'Chronologically' },
    { value: 'shortest', label: 'By length, from shortest' },
    { value: 'longest', label: 'By length, from longest' },
    { value: 'rating-high', label: 'By rating, from highest' },
    { value: 'rating-low', label: 'By rating, from lowest' },
    {
      value: 'rating-high-alt',
      label: 'By rating (Goodreads), from highest',
    },
  ];

export const MODEL_NOTE =
  'Available minutes = days × hours/day × 60. Available pages = minutes × pages/minute. Book minutes = pages ÷ pages/minute. “Read everything” lists the full English catalog; “few books” greedily packs books in the chosen sort order without exceeding the page budget (deterministic, not a global optimizer). Edition page counts are publisher-listed references.';

export const DISCLAIMER =
  'Educational reading planner only—not affiliated with the author, translators, or publishers. Page counts vary by edition; override assumptions by changing speed and hours.';

export { OLGA_BOOKS, type OlgaBook };

export interface OlgaTokarczukInput {
  readingMode: ReadingMode;
  startDate: string;
  totalDuration: string;
  durationUnit: DurationUnit;
  readingSpeed: ReadingSpeed;
  pagesPerMinute: string;
  hoursPerDay: string;
  sortOrder: SortOrder;
  /** When true, changing speed preset updates ppm; manual ppm edits clear this. */
  syncPpmFromPreset: boolean;
}

export interface BookReadingRow {
  book: OlgaBook;
  readingMinutes: number;
  readingHours: number;
  estimatedDays: number;
  formattedDuration: string;
}

export interface OlgaReadingResult {
  books: BookReadingRow[];
  totalBooks: number;
  totalPages: number;
  totalReadingMinutes: number;
  totalReadingHours: number;
  availableReadingMinutes: number;
  availablePages: number;
  remainingReadingMinutes: number;
  remainingPages: number;
  endDate: string;
  estimatedCompletionDate: string;
  fitsAvailableTime: boolean;
  additionalMinutesNeeded: number;
  ratingsAvailable: boolean;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type OlgaFieldErrors = {
  form?: string;
  startDate?: string;
  totalDuration?: string;
  endDate?: string;
  pagesPerMinute?: string;
  hoursPerDay?: string;
};

export function localTodayIso(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  today: string = localTodayIso()
): OlgaTokarczukInput {
  return {
    readingMode: 'few',
    startDate: today,
    totalDuration: '15',
    durationUnit: 'days',
    readingSpeed: 'average',
    pagesPerMinute: '0.5',
    hoursPerDay: '1',
    sortOrder: 'rating-high',
    syncPpmFromPreset: true,
  };
}

export function createBlankInput(): OlgaTokarczukInput {
  return {
    readingMode: 'few',
    startDate: '',
    totalDuration: '',
    durationUnit: 'days',
    readingSpeed: 'average',
    pagesPerMinute: '',
    hoursPerDay: '',
    sortOrder: 'rating-high',
    syncPpmFromPreset: true,
  };
}
