/**
 * TV Series Duration Calculator — runtime + binge schedule planner.
 * Distinguishes continuous runtime from calendar completion time.
 */

export type DurationUnit = 'seconds' | 'minutes' | 'hours';
export type DisplayUnit = 'minutes' | 'hours' | 'days' | 'weeks';
export type CalculationMode = 'average' | 'per-season';
export type ScheduleMode =
  | 'episodes-per-day'
  | 'hours-per-day'
  | 'episodes-per-week'
  | 'hours-per-week';
export type SkipMode = 'subtract-from-full' | 'content-only-add';

export const MODEL_NOTE =
  'Continuous runtime ≠ calendar days to finish. Average episode lengths are estimates—specials and finales vary. Skip settings treat credits/intros carefully so they are not double-counted. Schedules assume whole episodes unless noted.';

export const DISCLAIMER =
  'Independent Omega Calculators planning tool. Not affiliated with any streaming service or studio.';

export interface SeasonRow {
  id: string;
  seasonNumber: string;
  episodeCount: string;
  averageMinutes: string;
}

export interface TVSeriesDurationInput {
  seriesOpen: boolean;
  advancedOpen: boolean;
  seasonsOpen: boolean;
  scheduleOpen: boolean;
  progressOpen: boolean;

  calculationMode: CalculationMode;
  episodeDuration: string;
  durationUnit: DurationUnit;
  episodesPerSeason: string;
  seasons: string;
  seasonRows: SeasonRow[];

  skipMode: SkipMode;
  introMinutes: string;
  creditsMinutes: string;
  recapMinutes: string;
  skipIntro: boolean;
  skipCredits: boolean;
  skipRecap: boolean;

  completedEpisodes: string;
  currentEpisodeMinutesWatched: string;

  scheduleMode: ScheduleMode;
  episodesPerDay: string;
  hoursPerDay: string;
  episodesPerWeek: string;
  hoursPerWeek: string;
  sessionsPerWeek: string;
  episodesPerSession: string;
  breakMinutesPerSession: string;
  startDate: string;
  readingWeekdays: boolean[];

  displayUnit: DisplayUnit;
}

export interface SeasonBreakdown {
  seasonNumber: number;
  episodeCount: number;
  averageMinutes: number;
  totalMinutes: number;
  totalHours: number;
}

export interface TVSeriesDurationResult {
  totalEpisodes: number;
  totalMinutesRaw: number;
  totalHours: number;
  totalDays: number;
  totalWeeks: number;
  formattedRuntime: string;

  effectiveEpisodeMinutes: number | null;
  skipPerEpisodeMinutes: number;
  totalSkippedMinutes: number;
  adjustedTotalMinutes: number;
  adjustedFormatted: string;
  timeSavedFormatted: string;

  seasons: SeasonBreakdown[];

  completedEpisodes: number;
  remainingEpisodes: number;
  progressPercentage: number;
  remainingMinutes: number;
  remainingFormatted: string;

  sessionsRequired: number | null;
  bingeWeeks: number | null;
  episodesPerWeekEffective: number | null;
  hoursPerWeekEffective: number | null;
  requiredViewingDays: number | null;
  estimatedFinishDate: string | null;

  workday8hEquiv: number;
  movie2hEquiv: number;

  displayUnit: DisplayUnit;
  displayedTotal: number;
  displayedAdjusted: number;

  modelNote: string;
  disclaimer: string;
  warnings: string[];
}

export type TVSeriesFieldErrors = Partial<
  Record<keyof TVSeriesDurationInput | 'seasons' | 'weekdays' | 'skip', string>
>;

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createEmptyInput(): TVSeriesDurationInput {
  return {
    seriesOpen: true,
    advancedOpen: false,
    seasonsOpen: false,
    scheduleOpen: true,
    progressOpen: false,
    calculationMode: 'average',
    episodeDuration: '50',
    durationUnit: 'minutes',
    episodesPerSeason: '10',
    seasons: '8',
    seasonRows: [
      {
        id: 's1',
        seasonNumber: '1',
        episodeCount: '10',
        averageMinutes: '50',
      },
    ],
    skipMode: 'subtract-from-full',
    introMinutes: '2',
    creditsMinutes: '1',
    recapMinutes: '0',
    skipIntro: false,
    skipCredits: false,
    skipRecap: false,
    completedEpisodes: '0',
    currentEpisodeMinutesWatched: '0',
    scheduleMode: 'episodes-per-day',
    episodesPerDay: '2',
    hoursPerDay: '2',
    episodesPerWeek: '7',
    hoursPerWeek: '7',
    sessionsPerWeek: '4',
    episodesPerSession: '3',
    breakMinutesPerSession: '10',
    startDate: todayIso(),
    readingWeekdays: [true, true, true, true, true, true, true],
    displayUnit: 'hours',
  };
}

export function createBlankInput(): TVSeriesDurationInput {
  return {
    ...createEmptyInput(),
    episodeDuration: '',
    episodesPerSeason: '',
    seasons: '',
    introMinutes: '',
    creditsMinutes: '',
    recapMinutes: '',
    completedEpisodes: '',
    currentEpisodeMinutesWatched: '',
    episodesPerDay: '',
    hoursPerDay: '',
    episodesPerWeek: '',
    hoursPerWeek: '',
    sessionsPerWeek: '',
    episodesPerSession: '',
    breakMinutesPerSession: '',
    startDate: '',
    seasonRows: [
      { id: 's1', seasonNumber: '', episodeCount: '', averageMinutes: '' },
    ],
  };
}

export const EXAMPLE_PATCH: Partial<TVSeriesDurationInput> = {
  calculationMode: 'average',
  episodeDuration: '50',
  durationUnit: 'minutes',
  episodesPerSeason: '10',
  seasons: '8',
  skipIntro: false,
  skipCredits: false,
  skipRecap: false,
  completedEpisodes: '0',
  scheduleMode: 'episodes-per-day',
  episodesPerDay: '2',
  readingWeekdays: [true, true, true, true, true, true, true],
  displayUnit: 'hours',
};

export const EXAMPLE_SKIP_PATCH: Partial<TVSeriesDurationInput> = {
  ...EXAMPLE_PATCH,
  skipIntro: true,
  introMinutes: '2',
  skipMode: 'subtract-from-full',
};
