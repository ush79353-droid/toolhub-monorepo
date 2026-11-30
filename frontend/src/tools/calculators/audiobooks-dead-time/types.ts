/**
 * Audiobooks Calculator – Reclaim the Dead Time.
 * 52-week year convention for monthly (×52/12) and yearly (×52) estimates.
 * Efficiency is usable-attention estimate, not literal comprehension %.
 */

export type DurationUnit = 'minutes' | 'hours';
export type EfficiencyPreset =
  | 'focused'
  | 'well-concentrated'
  | 'medium'
  | 'distracted'
  | 'custom';
export type PlaybackPreset =
  | '0.75'
  | '1'
  | '1.25'
  | '1.5'
  | '1.75'
  | '2'
  | 'custom';

export type FieldOfInterest =
  | 'self-development'
  | 'business'
  | 'psychology'
  | 'history'
  | 'science'
  | 'fiction'
  | 'biography'
  | 'technology'
  | 'education'
  | 'language-learning'
  | 'other';

export const FIELD_OPTIONS: readonly {
  value: FieldOfInterest;
  label: string;
}[] = [
  { value: 'self-development', label: 'Self-development' },
  { value: 'business', label: 'Business' },
  { value: 'psychology', label: 'Psychology' },
  { value: 'history', label: 'History' },
  { value: 'science', label: 'Science' },
  { value: 'fiction', label: 'Fiction' },
  { value: 'biography', label: 'Biography' },
  { value: 'technology', label: 'Technology' },
  { value: 'education', label: 'Education' },
  { value: 'language-learning', label: 'Language Learning' },
  { value: 'other', label: 'Other' },
];

export const EFFICIENCY_PRESETS: Record<
  Exclude<EfficiencyPreset, 'custom'>,
  number
> = {
  focused: 100,
  'well-concentrated': 95,
  medium: 75,
  distracted: 50,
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

export const SPEED_COMPARE = [1, 1.25, 1.5, 2] as const;

export const MODEL_NOTE =
  'Available time is potentially reclaimable listening opportunity—not automatically wasted time. Never listen when it would reduce safety (e.g., needing full road awareness). Efficiency estimates usable listening attention, not exact comprehension. Monthly = weekly × 52/12; yearly = weekly × 52 (same 52-week year).';

export interface AudiobooksDeadTimeInput {
  activitiesOpen: boolean;
  prefsOpen: boolean;
  advancedOpen: boolean;
  traveling: string;
  householdChores: string;
  exercising: string;
  otherTime: string;
  activityUnit: DurationUnit;
  listeningDaysPerWeek: string;
  fieldOfInterest: FieldOfInterest;
  audiobookLength: string;
  audiobookLengthUnit: DurationUnit;
  efficiencyPreset: EfficiencyPreset;
  customEfficiency: string;
  playbackPreset: PlaybackPreset;
  customPlayback: string;
}

export interface SpeedCompareRow {
  speed: number;
  playbackHours: number;
  formatted: string;
}

export interface AudiobooksDeadTimeResult {
  dailyDeadMinutes: number;
  dailyDeadHours: number;
  weeklyDeadHours: number;
  monthlyDeadHours: number;
  yearlyDeadHours: number;
  listeningDaysPerWeek: number;
  efficiencyPercent: number;
  playbackSpeed: number;
  audiobookLengthHours: number;
  audiobookPlaybackDurationHours: number;
  effectiveDailyHours: number;
  effectiveWeeklyHours: number;
  effectiveMonthlyHours: number;
  effectiveYearlyHours: number;
  monthlyEquivalents: number;
  yearlyEquivalents: number;
  fullAudiobooksPerMonth: number;
  fullAudiobooksPerYear: number;
  progressTowardNextMonth: number;
  progressTowardNextYear: number;
  listeningDaysPerBook: number | null;
  calendarDaysPerBook: number | null;
  speedCompare: SpeedCompareRow[];
  fieldOfInterest: FieldOfInterest;
  explanation: string;
  modelNote: string;
}

export type AudiobooksDeadTimeFieldErrors = {
  form?: string;
  traveling?: string;
  householdChores?: string;
  exercising?: string;
  otherTime?: string;
  listeningDaysPerWeek?: string;
  audiobookLength?: string;
  customEfficiency?: string;
  customPlayback?: string;
};

export function createEmptyInput(): AudiobooksDeadTimeInput {
  return {
    activitiesOpen: true,
    prefsOpen: true,
    advancedOpen: true,
    traveling: '45',
    householdChores: '30',
    exercising: '30',
    otherTime: '15',
    activityUnit: 'minutes',
    listeningDaysPerWeek: '7',
    fieldOfInterest: 'self-development',
    audiobookLength: '10',
    audiobookLengthUnit: 'hours',
    efficiencyPreset: 'well-concentrated',
    customEfficiency: '90',
    playbackPreset: '1',
    customPlayback: '1.1',
  };
}

export function createBlankInput(): AudiobooksDeadTimeInput {
  return {
    ...createEmptyInput(),
    traveling: '',
    householdChores: '',
    exercising: '',
    otherTime: '',
    listeningDaysPerWeek: '',
    audiobookLength: '',
    customEfficiency: '',
    customPlayback: '',
  };
}

export type ExamplePreset = {
  id: string;
  label: string;
  patch: Partial<AudiobooksDeadTimeInput>;
};

export const EXAMPLE_PRESETS: readonly ExamplePreset[] = [
  {
    id: 'ex1',
    label: '2h/day @ 95% / 10h book',
    patch: {
      traveling: '45',
      householdChores: '30',
      exercising: '30',
      otherTime: '15',
      activityUnit: 'minutes',
      listeningDaysPerWeek: '7',
      audiobookLength: '10',
      audiobookLengthUnit: 'hours',
      efficiencyPreset: 'well-concentrated',
      playbackPreset: '1',
    },
  },
  {
    id: 'ex2',
    label: '1h/day × 5 days @ 1.5×',
    patch: {
      traveling: '60',
      householdChores: '0',
      exercising: '0',
      otherTime: '0',
      activityUnit: 'minutes',
      listeningDaysPerWeek: '5',
      audiobookLength: '10',
      audiobookLengthUnit: 'hours',
      efficiencyPreset: 'focused',
      playbackPreset: '1.5',
    },
  },
  {
    id: 'ex3',
    label: 'Distracted 50% commute',
    patch: {
      traveling: '90',
      householdChores: '0',
      exercising: '0',
      otherTime: '0',
      listeningDaysPerWeek: '5',
      efficiencyPreset: 'distracted',
      playbackPreset: '1',
      audiobookLength: '10',
      audiobookLengthUnit: 'hours',
    },
  },
];
