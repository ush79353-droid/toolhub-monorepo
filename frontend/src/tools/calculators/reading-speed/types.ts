export type ReadingMethod = 'page' | 'word';
export type PageSpeedUnit = 'pages-per-minute' | 'pages-per-hour';

export const DEFAULT_PAGES_PER_BOOK = 220;
export const DEFAULT_WORDS_PER_BOOK = 80_000;
/** Timed session defaults that match illustrative page/word fixtures. */
export const DEFAULT_PAGES_READ = 30;
export const DEFAULT_WORDS_READ = 15_000;

export const MODEL_NOTE =
  'Speed = amount read ÷ timed-session minutes. Daily amount = speed × daily reading minutes. Books/year = daily amount × 365 ÷ average book length. Page and word modes are separate measurements—do not mix units. Session duration is the timed sample used to measure speed; daily reading time projects that pace over a habit day.';

export const DISCLAIMER =
  'Educational estimate only—pace varies with text difficulty, language, edition layout, and comprehension goals. Average book length is a planning assumption, not a universal standard.';

export interface ReadingSpeedInput {
  dailyHours: string;
  dailyMinutes: string;
  method: ReadingMethod;
  averagePagesPerBook: string;
  averageWordsPerBook: string;
  /** Pages (or words) finished in the timed measurement session. */
  amountRead: string;
  sessionHours: string;
  sessionMinutes: string;
  pageSpeedUnit: PageSpeedUnit;
}

export interface ReadingSpeedResult {
  method: ReadingMethod;
  dailyReadingMinutes: number;
  sessionMinutes: number;
  readingSpeedPerMinute: number;
  readingSpeedDisplay: number;
  readingSpeedUnit: 'pages/min' | 'pages/hr' | 'words/min';
  formattedReadingSpeed: string;
  amountReadPerDay: number;
  amountReadUnit: 'pages/day' | 'words/day';
  formattedAmountPerDay: string;
  booksPerYear: number;
  formattedBooksPerYear: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type ReadingSpeedFieldErrors = {
  form?: string;
  dailyTime?: string;
  averageBookLength?: string;
  amountRead?: string;
  sessionTime?: string;
};

export function createEmptyInput(): ReadingSpeedInput {
  return {
    dailyHours: '1',
    dailyMinutes: '0',
    method: 'page',
    averagePagesPerBook: String(DEFAULT_PAGES_PER_BOOK),
    averageWordsPerBook: String(DEFAULT_WORDS_PER_BOOK),
    amountRead: String(DEFAULT_PAGES_READ),
    sessionHours: '1',
    sessionMinutes: '0',
    pageSpeedUnit: 'pages-per-minute',
  };
}

export function createBlankInput(): ReadingSpeedInput {
  return {
    dailyHours: '',
    dailyMinutes: '',
    method: 'page',
    averagePagesPerBook: '',
    averageWordsPerBook: '',
    amountRead: '',
    sessionHours: '',
    sessionMinutes: '',
    pageSpeedUnit: 'pages-per-minute',
  };
}
