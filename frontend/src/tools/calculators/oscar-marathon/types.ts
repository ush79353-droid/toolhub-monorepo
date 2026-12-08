/**
 * Oscar Marathon Calculator — types & defaults.
 * Independent planner; not affiliated with the Academy of Motion Picture Arts and Sciences.
 */

import { OSCAR_CATALOG, type OscarCategory } from './catalog';

export type MarathonFocus =
  | 'best-picture'
  | 'all-categories'
  | 'actor-actress'
  | 'director'
  | 'personalized';

export type MovieCountPreset = '3' | '5' | '10' | '15' | '20' | 'custom';

export type AvailabilityPreset =
  | 'one-day'
  | 'weekend'
  | 'one-week'
  | 'two-weeks'
  | 'custom';

export type BreakDurationPreset = '5' | '10' | '15' | '20' | '30' | 'custom' | '0';

export type MealBreakMode = 'none' | 'lunch' | 'dinner' | 'both';

export type DailyHoursPreset = '2' | '3' | '4' | '6' | '8' | 'custom';

export const MODEL_NOTE =
  'Runtimes use commonly cited theatrical listings (minutes, with credits) for Academy Award–winning features in this catalog. Independent planning tool — not affiliated with AMPAS / the Oscars.';

export const DISCLAIMER =
  'Educational schedule planner only. Award labels summarize documented wins for listed films. Runtime sources may differ slightly by cut or region.';

export const LUNCH_BREAK_MINUTES = 45;
export const DINNER_BREAK_MINUTES = 60;

export interface OscarMarathonInput {
  focus: MarathonFocus;
  movieCountPreset: MovieCountPreset;
  customMovieCount: string;
  availability: AvailabilityPreset;
  includeBreaks: boolean;
  breakPreset: BreakDurationPreset;
  customBreakMinutes: string;
  mealBreaks: MealBreakMode;
  dailyHoursPreset: DailyHoursPreset;
  customDailyHours: string;
  startDate: string;
  startTime: string;
  searchQuery: string;
  filterCategory: OscarCategory | 'all';
  selectedIds: string[];
  openPrefs: boolean;
  openViewing: boolean;
  openSchedule: boolean;
}

export interface ScheduleMovieRow {
  dayIndex: number;
  title: string;
  movieId: string;
  runtimeMinutes: number;
  kind: 'movie' | 'break' | 'meal';
  startLabel: string;
  endLabel: string;
}

export interface DaySummary {
  dayIndex: number;
  movies: ScheduleMovieRow[];
  movieMinutes: number;
  breakMinutes: number;
  mealMinutes: number;
  totalMinutes: number;
}

export interface OscarMarathonResult {
  selectedCount: number;
  movieRuntimeMinutes: number;
  betweenBreakMinutes: number;
  mealBreakMinutes: number;
  totalMarathonMinutes: number;
  dailyWatchMinutes: number;
  viewingDays: number;
  completionDate: string | null;
  days: DaySummary[];
  schedule: ScheduleMovieRow[];
  movieTitles: string[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type OscarMarathonFieldErrors = Partial<
  Record<
    | 'form'
    | 'selection'
    | 'customMovieCount'
    | 'customBreak'
    | 'customDaily'
    | 'startDate',
    string
  >
>;

export function defaultIdsForFocus(
  focus: MarathonFocus,
  count: number,
): string[] {
  let pool = [...OSCAR_CATALOG];
  if (focus === 'best-picture') {
    pool = pool.filter((m) => m.categories.includes('best-picture'));
  } else if (focus === 'actor-actress') {
    pool = pool.filter(
      (m) =>
        m.categories.includes('best-actor') ||
        m.categories.includes('best-actress'),
    );
  } else if (focus === 'director') {
    pool = pool.filter((m) => m.categories.includes('best-director'));
  }
  // newest Oscar year first for presets
  pool.sort((a, b) => b.oscarYear - a.oscarYear || b.releaseYear - a.releaseYear);
  return pool.slice(0, Math.max(0, count)).map((m) => m.id);
}

export function createDefaultInput(): OscarMarathonInput {
  const ids = defaultIdsForFocus('best-picture', 5);
  return {
    focus: 'best-picture',
    movieCountPreset: '5',
    customMovieCount: '5',
    availability: 'weekend',
    includeBreaks: true,
    breakPreset: '15',
    customBreakMinutes: '15',
    mealBreaks: 'none',
    dailyHoursPreset: '4',
    customDailyHours: '4',
    startDate: '',
    startTime: '18:00',
    searchQuery: '',
    filterCategory: 'all',
    selectedIds: ids,
    openPrefs: true,
    openViewing: true,
    openSchedule: true,
  };
}

export function createBlankInput(): OscarMarathonInput {
  return {
    ...createDefaultInput(),
    selectedIds: [],
    focus: 'personalized',
    movieCountPreset: 'custom',
  };
}

export function createEmptyInput(): OscarMarathonInput {
  return createDefaultInput();
}
