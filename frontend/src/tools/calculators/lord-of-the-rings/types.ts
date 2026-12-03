/**
 * The Lord of the Rings Calculator — reading & movie marathon planner.
 * Independent fan-oriented planning tool; not an official franchise product.
 */

export type CalcMode = 'books' | 'movies' | 'both';
export type ReadingSpeedPreset = 'leisurely' | 'normal' | 'fast' | 'custom';
export type SpeedUnit = 'ppm' | 'pph';
export type DailyUnit = 'minutes' | 'hours';
export type MovieEdition = 'theatrical' | 'extended';
export type ScheduleMode = 'sequential' | 'parallel' | 'custom';
export type ReadingOrderPreset = 'publication' | 'main-story' | 'custom';

export const MODEL_NOTE =
  'Educational planner only. Page counts are illustrative defaults you can edit—editions differ. Movie runtimes are common cited theatrical/extended defaults and can be overridden. Not affiliated with the Tolkien Estate, Middle-earth Enterprises, or film rights holders.';

export const DISCLAIMER =
  'Independent Omega Calculators fan tool. Titles identify published works and films; no official partnership is claimed.';

/** Pages per minute for presets (illustrative). */
export const SPEED_PRESET_PPM: Record<
  Exclude<ReadingSpeedPreset, 'custom'>,
  number
> = {
  leisurely: 0.35,
  normal: 0.5,
  fast: 0.75,
};

export interface BookDef {
  id: string;
  title: string;
  /** Illustrative default page count — user-editable. */
  defaultPages: number;
  editionNote: string;
}

/**
 * Illustrative one-volume / common paperback-ish defaults.
 * Users must override for their edition.
 */
export const BOOK_CATALOG: readonly BookDef[] = [
  {
    id: 'fellowship',
    title: 'The Fellowship of the Ring',
    defaultPages: 423,
    editionNote: 'Illustrative default; edit for your edition',
  },
  {
    id: 'two-towers',
    title: 'The Two Towers',
    defaultPages: 352,
    editionNote: 'Illustrative default; edit for your edition',
  },
  {
    id: 'return-king',
    title: 'The Return of the King',
    defaultPages: 416,
    editionNote: 'Illustrative default; edit for your edition',
  },
  {
    id: 'hobbit',
    title: 'The Hobbit',
    defaultPages: 310,
    editionNote: 'Illustrative default; edit for your edition',
  },
  {
    id: 'silmarillion',
    title: 'The Silmarillion',
    defaultPages: 365,
    editionNote: 'Illustrative default; edit for your edition',
  },
] as const;

export const PUBLICATION_ORDER = [
  'hobbit',
  'fellowship',
  'two-towers',
  'return-king',
  'silmarillion',
] as const;

export const MAIN_STORY_ORDER = [
  'fellowship',
  'two-towers',
  'return-king',
] as const;

export interface MovieDef {
  id: string;
  title: string;
  trilogy: 'lotr' | 'hobbit';
  theatricalMinutes: number;
  extendedMinutes: number;
  runtimeSource: string;
}

/**
 * Widely cited theatrical / extended runtimes (minutes).
 * Users may override; extended cuts differ by release.
 */
export const MOVIE_CATALOG: readonly MovieDef[] = [
  {
    id: 'fotr',
    title: 'The Fellowship of the Ring',
    trilogy: 'lotr',
    theatricalMinutes: 178,
    extendedMinutes: 228,
    runtimeSource: 'Common theatrical ~178 min; extended ~228 min',
  },
  {
    id: 'ttt',
    title: 'The Two Towers',
    trilogy: 'lotr',
    theatricalMinutes: 179,
    extendedMinutes: 235,
    runtimeSource: 'Common theatrical ~179 min; extended ~235 min',
  },
  {
    id: 'rotk',
    title: 'The Return of the King',
    trilogy: 'lotr',
    theatricalMinutes: 201,
    extendedMinutes: 263,
    runtimeSource: 'Common theatrical ~201 min; extended ~263 min',
  },
  {
    id: 'auj',
    title: 'The Hobbit: An Unexpected Journey',
    trilogy: 'hobbit',
    theatricalMinutes: 169,
    extendedMinutes: 182,
    runtimeSource: 'Common theatrical ~169 min; extended ~182 min',
  },
  {
    id: 'dos',
    title: 'The Hobbit: The Desolation of Smaug',
    trilogy: 'hobbit',
    theatricalMinutes: 161,
    extendedMinutes: 186,
    runtimeSource: 'Common theatrical ~161 min; extended ~186 min',
  },
  {
    id: 'botfa',
    title: 'The Hobbit: The Battle of the Five Armies',
    trilogy: 'hobbit',
    theatricalMinutes: 144,
    extendedMinutes: 164,
    runtimeSource: 'Common theatrical ~144 min; extended ~164 min',
  },
] as const;

export interface LordOfTheRingsInput {
  mode: CalcMode;
  /** Selected book ids */
  selectedBooks: string[];
  /** Override pages keyed by book id */
  bookPages: Record<string, string>;
  readingOrderPreset: ReadingOrderPreset;
  /** Custom order of book ids when preset is custom */
  customBookOrder: string[];
  speedPreset: ReadingSpeedPreset;
  customSpeed: string;
  speedUnit: SpeedUnit;
  dailyReading: string;
  dailyReadingUnit: DailyUnit;
  readingStartDate: string;
  /** Weekday flags Sun=0 … Sat=6; all true = every day */
  readingWeekdays: boolean[];
  selectedMovies: string[];
  movieEdition: MovieEdition;
  /** Override runtime minutes keyed by movie id */
  movieRuntimes: Record<string, string>;
  movieStartDate: string;
  movieStartTime: string;
  breakMinutes: string;
  breakAfterEachMovie: boolean;
  dailyWatching: string;
  dailyWatchingUnit: DailyUnit;
  watchingWeekdays: boolean[];
  scheduleMode: ScheduleMode;
  /** For custom: which days for reading vs watching when both */
  bothStartDate: string;
}

export interface BookBreakdownRow {
  id: string;
  title: string;
  pages: number;
  readingMinutes: number;
  orderIndex: number;
}

export interface MovieBreakdownRow {
  id: string;
  title: string;
  runtimeMinutes: number;
  edition: MovieEdition;
}

export interface LordOfTheRingsResult {
  mode: CalcMode;
  bookCount: number;
  totalPages: number;
  pagesPerMinute: number;
  totalReadingMinutes: number;
  dailyReadingMinutes: number;
  requiredReadingDays: number | null;
  readingCompletionDate: string | null;
  avgDaysPerBook: number | null;
  bookRows: BookBreakdownRow[];
  movieCount: number;
  totalRuntimeMinutes: number;
  totalBreakMinutes: number;
  totalMarathonMinutes: number;
  dailyWatchingMinutes: number;
  requiredWatchingDays: number | null;
  movieCompletionDate: string | null;
  movieCompletionDateTime: string | null;
  movieRows: MovieBreakdownRow[];
  combinedActivityMinutes: number;
  overallCompletionDate: string | null;
  totalScheduledDays: number | null;
  scheduleNote: string;
  modelNote: string;
  disclaimer: string;
  warnings: string[];
}

export type LordOfTheRingsFieldErrors = Partial<
  Record<
    | 'form'
    | 'customSpeed'
    | 'dailyReading'
    | 'readingStartDate'
    | 'breakMinutes'
    | 'dailyWatching'
    | 'movieStartDate'
    | 'movieStartTime'
    | 'bothStartDate'
    | 'books'
    | 'movies',
    string
  >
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
  for (const b of BOOK_CATALOG) out[b.id] = String(b.defaultPages);
  return out;
}

function defaultMovieRuntimes(edition: MovieEdition): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of MOVIE_CATALOG) {
    out[m.id] = String(
      edition === 'extended' ? m.extendedMinutes : m.theatricalMinutes
    );
  }
  return out;
}

export function createEmptyInput(): LordOfTheRingsInput {
  return {
    mode: 'books',
    selectedBooks: ['fellowship', 'two-towers', 'return-king'],
    bookPages: defaultBookPages(),
    readingOrderPreset: 'publication',
    customBookOrder: [...PUBLICATION_ORDER],
    speedPreset: 'normal',
    customSpeed: '0.5',
    speedUnit: 'ppm',
    dailyReading: '60',
    dailyReadingUnit: 'minutes',
    readingStartDate: todayIso(),
    readingWeekdays: [true, true, true, true, true, true, true],
    selectedMovies: ['fotr', 'ttt', 'rotk'],
    movieEdition: 'theatrical',
    movieRuntimes: defaultMovieRuntimes('theatrical'),
    movieStartDate: todayIso(),
    movieStartTime: '18:00',
    breakMinutes: '15',
    breakAfterEachMovie: true,
    dailyWatching: '180',
    dailyWatchingUnit: 'minutes',
    watchingWeekdays: [true, true, true, true, true, true, true],
    scheduleMode: 'sequential',
    bothStartDate: todayIso(),
  };
}

export function createBlankInput(): LordOfTheRingsInput {
  const base = createEmptyInput();
  return {
    ...base,
    selectedBooks: [],
    selectedMovies: [],
    customSpeed: '',
    dailyReading: '',
    dailyWatching: '',
    breakMinutes: '',
    readingStartDate: '',
    movieStartDate: '',
    movieStartTime: '',
    bothStartDate: '',
  };
}
