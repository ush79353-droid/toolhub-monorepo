/**
 * The Witcher Calculator — unofficial fan reading planner.
 * Titles identify published works; page counts are illustrative edition estimates.
 */

export type ReadingSpeed = 'slow' | 'normal' | 'fast' | 'custom';
export type ReadingOrder =
  | 'publication'
  | 'chronological'
  | 'short-stories'
  | 'main-saga'
  | 'custom';
export type DailyUnit = 'minutes' | 'hours';
export type BookCategory = 'short-stories' | 'main-saga' | 'standalone';

/** Minutes per page for presets (planning assumptions, not universal standards). */
export const SPEED_MINUTES_PER_PAGE: Record<
  Exclude<ReadingSpeed, 'custom'>,
  number
> = {
  slow: 4,
  normal: 2,
  fast: 1,
};

export const MODEL_NOTE =
  'Unofficial fan reading planner. Page counts are labeled edition estimates you can edit—printings differ by language and format. Chronological order is a common suggestion, not an indisputable timeline (stories overlap). Polish vs English publication sequences differ; “publication” here follows the widely recommended English reading sequence based on intended story order.';

export const DISCLAIMER =
  'This is an unofficial fan-created reading planner and is not affiliated with or endorsed by the creators, publishers, or rights holders of The Witcher.';

export interface WitcherBook {
  id: string;
  title: string;
  /** Original Polish publication year (approximate first book publication). */
  originalPublicationYear: number;
  /** Illustrative English-paperback-ish page estimate — user-editable. */
  estimatedPages: number;
  category: BookCategory;
  chronologicalOrder: number;
  /** Recommended English reading / intended sequence (1-based). */
  publicationOrder: number;
  description: string;
}

/**
 * Core Witcher novels by Andrzej Sapkowski.
 * Years: original Polish first book publications (approx.).
 * Page counts: illustrative defaults—override for your edition.
 */
export const WITCHER_BOOKS: readonly WitcherBook[] = [
  {
    id: 'last-wish',
    title: 'The Last Wish',
    originalPublicationYear: 1993,
    estimatedPages: 288,
    category: 'short-stories',
    chronologicalOrder: 2,
    publicationOrder: 1,
    description:
      'Short-story collection (Polish Ostatnie życzenie, 1993). Common English reading start.',
  },
  {
    id: 'sword-destiny',
    title: 'Sword of Destiny',
    originalPublicationYear: 1992,
    estimatedPages: 384,
    category: 'short-stories',
    chronologicalOrder: 4,
    publicationOrder: 2,
    description:
      'Short-story collection (Polish Miecz przeznaczenia, 1992). Often read after The Last Wish in English plans.',
  },
  {
    id: 'blood-elves',
    title: 'Blood of Elves',
    originalPublicationYear: 1994,
    estimatedPages: 320,
    category: 'main-saga',
    chronologicalOrder: 5,
    publicationOrder: 3,
    description: 'Main saga volume 1 (Polish Krew elfów, 1994).',
  },
  {
    id: 'time-contempt',
    title: 'Time of Contempt',
    originalPublicationYear: 1995,
    estimatedPages: 352,
    category: 'main-saga',
    chronologicalOrder: 6,
    publicationOrder: 4,
    description: 'Main saga volume 2 (Polish Czas pogardy, 1995).',
  },
  {
    id: 'baptism-fire',
    title: 'Baptism of Fire',
    originalPublicationYear: 1996,
    estimatedPages: 352,
    category: 'main-saga',
    chronologicalOrder: 7,
    publicationOrder: 5,
    description: 'Main saga volume 3 (Polish Chrzest ognia, 1996).',
  },
  {
    id: 'tower-swallow',
    title: 'The Tower of the Swallow',
    originalPublicationYear: 1997,
    estimatedPages: 448,
    category: 'main-saga',
    chronologicalOrder: 8,
    publicationOrder: 6,
    description: 'Main saga volume 4 (Polish Wieża Jaskółki, 1997).',
  },
  {
    id: 'lady-lake',
    title: 'The Lady of the Lake',
    originalPublicationYear: 1999,
    estimatedPages: 544,
    category: 'main-saga',
    chronologicalOrder: 9,
    publicationOrder: 7,
    description: 'Main saga volume 5 (Polish Pani Jeziora, 1999).',
  },
  {
    id: 'season-storms',
    title: 'Season of Storms',
    originalPublicationYear: 2013,
    estimatedPages: 384,
    category: 'standalone',
    chronologicalOrder: 3,
    publicationOrder: 8,
    description:
      'Standalone novel (Polish Sezon burz, 2013). Often placed between short-story collections chronologically.',
  },
  {
    id: 'crossroads-ravens',
    title: 'Crossroads of Ravens',
    originalPublicationYear: 2024,
    estimatedPages: 320,
    category: 'standalone',
    chronologicalOrder: 1,
    publicationOrder: 9,
    description:
      'Prequel novel (Polish Rozdroże kruków, 2024). Young Geralt—common chronological first; verify your edition page count.',
  },
] as const;

export const PUBLICATION_ORDER_IDS = [...WITCHER_BOOKS]
  .sort((a, b) => a.publicationOrder - b.publicationOrder)
  .map((b) => b.id);

export const CHRONOLOGICAL_ORDER_IDS = [...WITCHER_BOOKS]
  .sort((a, b) => a.chronologicalOrder - b.chronologicalOrder)
  .map((b) => b.id);

export const SHORT_STORY_IDS = WITCHER_BOOKS.filter(
  (b) => b.category === 'short-stories'
)
  .sort((a, b) => a.publicationOrder - b.publicationOrder)
  .map((b) => b.id);

export const MAIN_SAGA_IDS = WITCHER_BOOKS.filter(
  (b) => b.category === 'main-saga'
)
  .sort((a, b) => a.publicationOrder - b.publicationOrder)
  .map((b) => b.id);

export interface BookScheduleRow {
  id: string;
  title: string;
  pages: number;
  remainingPages: number;
  readingMinutes: number;
  estimatedDays: number | null;
  completionDate: string | null;
  orderIndex: number;
  completed: boolean;
}

export interface WitcherCalculatorInput {
  prefsOpen: boolean;
  booksOpen: boolean;
  progressOpen: boolean;
  scheduleOpen: boolean;

  startDate: string;
  readingSpeed: ReadingSpeed;
  customMinutesPerPage: string;
  dailyReading: string;
  dailyReadingUnit: DailyUnit;
  readingOrder: ReadingOrder;
  selectedBookIds: string[];
  customBookOrder: string[];
  bookPages: Record<string, string>;
  completedBookIds: string[];
  /** Pages already read in the first incomplete selected book */
  currentBookPagesRead: string;
  /** Sun=0 … Sat=6 */
  readingWeekdays: boolean[];
  breakDays: string;
}

export interface WitcherCalculatorResult {
  totalBooks: number;
  completedBooks: number;
  remainingBooks: number;
  totalPages: number;
  completedPages: number;
  remainingPages: number;
  minutesPerPage: number;
  dailyReadingMinutes: number;
  totalReadingMinutes: number;
  remainingReadingMinutes: number;
  totalReadingHours: number;
  estimatedReadingDays: number | null;
  estimatedFinishDate: string | null;
  progressPercentage: number;
  startDate: string;
  schedule: BookScheduleRow[];
  modelNote: string;
  disclaimer: string;
  warnings: string[];
}

export type WitcherFieldErrors = Partial<
  Record<keyof WitcherCalculatorInput | 'books' | 'weekdays', string>
>;

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultBookPages(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const b of WITCHER_BOOKS) out[b.id] = String(b.estimatedPages);
  return out;
}

export function createEmptyInput(): WitcherCalculatorInput {
  return {
    prefsOpen: true,
    booksOpen: true,
    progressOpen: true,
    scheduleOpen: true,
    startDate: todayIso(),
    readingSpeed: 'normal',
    customMinutesPerPage: '2',
    dailyReading: '1',
    dailyReadingUnit: 'hours',
    readingOrder: 'publication',
    selectedBookIds: [...PUBLICATION_ORDER_IDS],
    customBookOrder: [...PUBLICATION_ORDER_IDS],
    bookPages: defaultBookPages(),
    completedBookIds: [],
    currentBookPagesRead: '0',
    readingWeekdays: [true, true, true, true, true, true, true],
    breakDays: '0',
  };
}

export function createBlankInput(): WitcherCalculatorInput {
  return {
    ...createEmptyInput(),
    selectedBookIds: [],
    completedBookIds: [],
    customMinutesPerPage: '',
    dailyReading: '',
    startDate: '',
    currentBookPagesRead: '',
    breakDays: '',
  };
}

/** Sample math books (generic) for unit-test / Load example — not claimed Witcher page counts. */
export const EXAMPLE_PATCH: Partial<WitcherCalculatorInput> = {
  readingOrder: 'custom',
  selectedBookIds: ['last-wish', 'sword-destiny', 'blood-elves'],
  customBookOrder: ['last-wish', 'sword-destiny', 'blood-elves'],
  bookPages: {
    ...defaultBookPages(),
    'last-wish': '300',
    'sword-destiny': '350',
    'blood-elves': '320',
  },
  readingSpeed: 'normal',
  customMinutesPerPage: '2',
  dailyReading: '60',
  dailyReadingUnit: 'minutes',
  completedBookIds: [],
  currentBookPagesRead: '0',
  breakDays: '0',
  readingWeekdays: [true, true, true, true, true, true, true],
};
