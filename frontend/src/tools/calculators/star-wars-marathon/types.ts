/**
 * Star Wars Marathon Calculator — types & defaults.
 * Independent Omega Calculators fan planner; not affiliated with Lucasfilm/Disney.
 */

import {
  SKYWALKER_SAGA_IDS,
  STAR_WARS_CATALOG,
} from './catalog';

export type ViewingOrder =
  | 'release'
  | 'chronological'
  | 'episode'
  | 'machete'
  | 'custom';

export type MarathonMode = 'continuous' | 'daily';

export type BreakPolicy = 'none' | 'between-titles' | 'interval';

export type ContentPreset =
  | 'skywalker'
  | 'all-movies'
  | 'movies-plus-clone-wars-film'
  | 'live-action-series'
  | 'animated-series'
  | 'all-content'
  | 'custom';

export type DailyUnit = 'minutes' | 'hours';

export const MODEL_NOTE =
  'Movie defaults use commonly cited theatrical runtimes (with credits). TV series totals are labeled binge estimates—streams and credit skips differ. Title-level chronology is a simplified fan list, not a scene-by-scene timeline. Independent fan tool; not affiliated with Lucasfilm, Disney, or any official Star Wars brand.';

export const DISCLAIMER =
  'Omega Calculators is an independent site. Titles identify publicly released works for planning only. No endorsement by Lucasfilm or Disney is claimed or implied.';

export interface StarWarsMarathonInput {
  viewingOrder: ViewingOrder;
  contentPreset: ContentPreset;
  selectedIds: string[];
  /** Custom order of ids (also used when viewingOrder is custom). */
  customOrder: string[];
  /** Optional runtime overrides (minutes) keyed by content id. */
  runtimeOverrides: Record<string, string>;
  mode: MarathonMode;
  dailyWatch: string;
  dailyWatchUnit: DailyUnit;
  startDate: string;
  startTime: string;
  watchingWeekdays: boolean[];
  breakPolicy: BreakPolicy;
  breakDuration: string;
  breakInterval: string;
  /** Continuous multi-day: sleep minutes per calendar night between watching days. */
  includeSleep: boolean;
  sleepMinutes: string;
  /** Prefer not splitting a title across days when daily mode. */
  keepTitlesIntact: boolean;
  /** Completed content ids for progress. */
  completedIds: string[];
}

export interface ScheduleRow {
  dayIndex: number;
  date: string;
  title: string;
  contentId: string;
  durationMinutes: number;
  kind: 'content' | 'break' | 'sleep';
}

export interface ContentBreakdownRow {
  id: string;
  title: string;
  runtimeMinutes: number;
  runtimeIsEstimate: boolean;
  type: string;
  orderIndex: number;
  completed: boolean;
}

export interface StarWarsMarathonResult {
  orderedIds: string[];
  contentMinutes: number;
  breakMinutes: number;
  sleepMinutes: number;
  elapsedMinutes: number;
  selectedMovieCount: number;
  selectedSeriesCount: number;
  selectedEpisodeCount: number;
  hasEstimatedRuntimes: boolean;
  requiredViewingDays: number | null;
  completionDate: string | null;
  completionDateTime: string | null;
  dailyWatchMinutes: number;
  progressPercent: number;
  completedMinutes: number;
  remainingMinutes: number;
  rows: ContentBreakdownRow[];
  schedule: ScheduleRow[];
  modelNote: string;
  disclaimer: string;
  warnings: string[];
}

export type StarWarsMarathonFieldErrors = Partial<
  Record<
    | 'form'
    | 'selection'
    | 'dailyWatch'
    | 'startDate'
    | 'startTime'
    | 'breakDuration'
    | 'breakInterval'
    | 'sleepMinutes'
    | 'runtimes',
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

function defaultOverrides(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const c of STAR_WARS_CATALOG) {
    out[c.id] = String(c.totalRuntimeMinutes);
  }
  return out;
}

export function createEmptyInput(): StarWarsMarathonInput {
  const selected = [...SKYWALKER_SAGA_IDS];
  return {
    viewingOrder: 'release',
    contentPreset: 'skywalker',
    selectedIds: selected,
    customOrder: selected,
    runtimeOverrides: defaultOverrides(),
    mode: 'daily',
    dailyWatch: '180',
    dailyWatchUnit: 'minutes',
    startDate: todayIso(),
    startTime: '18:00',
    watchingWeekdays: [true, true, true, true, true, true, true],
    breakPolicy: 'between-titles',
    breakDuration: '15',
    breakInterval: '90',
    includeSleep: false,
    sleepMinutes: '480',
    keepTitlesIntact: true,
    completedIds: [],
  };
}

export function createBlankInput(): StarWarsMarathonInput {
  const base = createEmptyInput();
  return {
    ...base,
    selectedIds: [],
    customOrder: [],
    contentPreset: 'custom',
    dailyWatch: '',
    startDate: '',
    startTime: '',
    breakDuration: '',
    breakInterval: '',
    sleepMinutes: '',
    completedIds: [],
  };
}

export const PROGRESS_STORAGE_KEY = 'omega:star-wars-marathon:progress';
