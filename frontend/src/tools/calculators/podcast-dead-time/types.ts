/**
 * Podcast Calculator – Kill Your Dead Time.
 * Mean tropical year aggregation: weekly × (365.2425/7) for yearly;
 * monthly = yearly / 12. Efficiency = usable-attention estimate, not comprehension %.
 */

export type DurationUnit = 'minutes' | 'hours';

export type EfficiencyPreset =
  | 'focused'
  | 'mostly'
  | 'moderate'
  | 'occasional'
  | 'custom';

export type PlaybackPreset =
  | '0.75'
  | '1'
  | '1.25'
  | '1.5'
  | '1.75'
  | '2'
  | 'custom';

export const EFFICIENCY_PRESETS: Record<
  Exclude<EfficiencyPreset, 'custom'>,
  number
> = {
  focused: 100,
  mostly: 75,
  moderate: 50,
  occasional: 25,
};

export const PLAYBACK_PRESETS: Record<
  Exclude<PlaybackPreset, 'custom'>,
  number
> = {
  '0.75': 0.75,
  '1': 1,
  '1.25': 1.25,
  '1.5': 1.5,
  '1.75': 1.75,
  '2': 2,
};

export const SPEED_COMPARE = [1, 1.25, 1.5, 1.75, 2] as const;

/** Mean tropical year days — yearly = weekly × (DAYS_PER_YEAR / 7). */
export const DAYS_PER_YEAR = 365.2425;

export const MODEL_NOTE =
  '“Reclaimed” time means potential listening during routine activities—not guaranteed free hours or productivity gains. Never listen when full attention to safety is required. Efficiency is an assumption about suitable listening attention, not measured comprehension. Yearly uses weekly × 365.2425/7; monthly = yearly/12.';

export interface CustomActivity {
  id: string;
  label: string;
  value: string;
}

export interface PodcastDeadTimeInput {
  activitiesOpen: boolean;
  prefsOpen: boolean;
  traveling: string;
  householdChores: string;
  exercising: string;
  otherTime: string;
  customActivities: CustomActivity[];
  activityUnit: DurationUnit;
  listeningDaysPerWeek: string;
  episodeLength: string;
  episodeLengthUnit: DurationUnit;
  efficiencyPreset: EfficiencyPreset;
  customEfficiency: string;
  playbackPreset: PlaybackPreset;
  customPlayback: string;
}

export interface ActivityBreakdownRow {
  id: string;
  label: string;
  minutes: number;
}

export interface SpeedCompareRow {
  speed: number;
  minutesForWeeklyContent: number;
  formatted: string;
}

export interface PodcastDeadTimeResult {
  availableMinutesPerDay: number;
  effectiveListeningMinutesPerDay: number;
  listeningDaysPerWeek: number;
  efficiencyPercent: number;
  playbackSpeed: number;
  episodeLengthMinutes: number;

  weeklyListeningMinutes: number;
  monthlyListeningMinutes: number;
  yearlyListeningMinutes: number;

  weeklyContentMinutes: number;
  monthlyContentMinutes: number;
  yearlyContentMinutes: number;

  weeklyEpisodeEquivalents: number;
  monthlyEpisodeEquivalents: number;
  yearlyEpisodeEquivalents: number;

  weeklyCompleteEpisodes: number;
  monthlyCompleteEpisodes: number;
  yearlyCompleteEpisodes: number;

  /** Positive = time saved vs 1× for weekly content; negative = slower than 1×. */
  playbackTimeSavedMinutesWeekly: number;

  activityBreakdown: ActivityBreakdownRow[];
  speedCompare: SpeedCompareRow[];
  overDayWarning: boolean;
  explanation: string;
  modelNote: string;
}

export type PodcastDeadTimeFieldErrors = {
  form?: string;
  traveling?: string;
  householdChores?: string;
  exercising?: string;
  otherTime?: string;
  listeningDaysPerWeek?: string;
  episodeLength?: string;
  customEfficiency?: string;
  customPlayback?: string;
  customActivities?: string;
};

export function createEmptyInput(): PodcastDeadTimeInput {
  return {
    activitiesOpen: true,
    prefsOpen: true,
    traveling: '0',
    householdChores: '0',
    exercising: '0',
    otherTime: '0',
    customActivities: [],
    activityUnit: 'minutes',
    listeningDaysPerWeek: '7',
    episodeLength: '45',
    episodeLengthUnit: 'minutes',
    efficiencyPreset: 'mostly',
    customEfficiency: '80',
    playbackPreset: '1',
    customPlayback: '1.1',
  };
}

export function createBlankInput(): PodcastDeadTimeInput {
  return {
    ...createEmptyInput(),
    traveling: '',
    householdChores: '',
    exercising: '',
    otherTime: '',
    customActivities: [],
    listeningDaysPerWeek: '',
    episodeLength: '',
    customEfficiency: '',
    customPlayback: '',
  };
}

export const EXAMPLE_PRESETS: readonly {
  id: string;
  label: string;
  patch: Partial<PodcastDeadTimeInput>;
}[] = [
  {
    id: 'ex1',
    label: '120 min @ 75% / 1.5×',
    patch: {
      traveling: '45',
      householdChores: '30',
      exercising: '30',
      otherTime: '15',
      activityUnit: 'minutes',
      listeningDaysPerWeek: '7',
      episodeLength: '45',
      episodeLengthUnit: 'minutes',
      efficiencyPreset: 'mostly',
      playbackPreset: '1.5',
      customActivities: [],
    },
  },
  {
    id: 'ex2',
    label: 'Commute 60×5 @ 1×',
    patch: {
      traveling: '60',
      householdChores: '0',
      exercising: '0',
      otherTime: '0',
      listeningDaysPerWeek: '5',
      episodeLength: '45',
      episodeLengthUnit: 'minutes',
      efficiencyPreset: 'focused',
      playbackPreset: '1',
    },
  },
];
