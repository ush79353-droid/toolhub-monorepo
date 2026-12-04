/**
 * TikTok Time Alternatives — habit → language / activity / alternative content.
 * Illustrative opportunity estimates only; not fluency or weight-loss guarantees.
 */

export type UsageFrequency = 'daily' | 'weekly' | 'monthly';
export type TimeUnit = 'seconds' | 'minutes' | 'hours';
export type WeightUnit = 'kg' | 'lb';
export type LanguageDifficulty = 'easy' | 'medium' | 'hard' | 'very-hard';

export type ActivityType =
  | 'walking'
  | 'running'
  | 'cycling'
  | 'swimming'
  | 'dancing'
  | 'hiking'
  | 'jump-rope'
  | 'strength-training'
  | 'yoga';

/** Average days per Gregorian month / year for planning averages. */
export const DAYS_PER_MONTH = 30.4375;
export const DAYS_PER_YEAR = 365.25;
export const LB_PER_KG = 2.2046226218;

/** Approximate MET values (Compendium-style planning figures). */
export const ACTIVITY_MET: Record<ActivityType, number> = {
  walking: 3.5,
  running: 9.8,
  cycling: 7.5,
  swimming: 8.0,
  dancing: 5.5,
  hiking: 6.0,
  'jump-rope': 11.0,
  'strength-training': 5.0,
  yoga: 3.0,
};

/** Illustrative study-hour benchmarks toward basic conversational familiarity. */
export const LANGUAGE_HOUR_BENCHMARK: Record<LanguageDifficulty, number> = {
  easy: 600,
  medium: 900,
  hard: 1100,
  'very-hard': 2200,
};

export const FREQUENCY_OPTIONS: readonly {
  value: UsageFrequency;
  label: string;
}[] = [
  { value: 'daily', label: 'Times per day' },
  { value: 'weekly', label: 'Times per week' },
  { value: 'monthly', label: 'Times per month' },
];

export const TIME_UNIT_OPTIONS: readonly { value: TimeUnit; label: string }[] = [
  { value: 'hours', label: 'hours' },
  { value: 'minutes', label: 'minutes' },
  { value: 'seconds', label: 'seconds' },
];

export const DIFFICULTY_OPTIONS: readonly {
  value: LanguageDifficulty;
  label: string;
}[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
  { value: 'very-hard', label: 'Very hard' },
];

export const LANGUAGE_OPTIONS = [
  'Spanish',
  'French',
  'German',
  'Italian',
  'Portuguese',
  'Dutch',
  'Japanese',
  'Korean',
  'Chinese',
  'Arabic',
  'Other',
] as const;

export const ACTIVITY_OPTIONS: readonly {
  value: ActivityType;
  label: string;
}[] = [
  { value: 'walking', label: 'Walking' },
  { value: 'running', label: 'Running' },
  { value: 'cycling', label: 'Cycling' },
  { value: 'swimming', label: 'Swimming' },
  { value: 'dancing', label: 'Dancing' },
  { value: 'hiking', label: 'Hiking' },
  { value: 'jump-rope', label: 'Jump rope' },
  { value: 'strength-training', label: 'Strength training' },
  { value: 'yoga', label: 'Yoga' },
];

export const MODEL_NOTE =
  'TikTok time is normalized to average daily minutes (month ≈ 30.4375 days; year ≈ 365.25). Language hours and MET calories are illustrative opportunity models—not fluency or weight-loss guarantees. ~7700 kcal ≈ 1 kg body-fat energy equivalent is a rough label only.';

export const DISCLAIMER =
  'Educational planning helper only—not medical, mental-health, fitness, or language-learning advice. Actual outcomes depend on diet, intensity, prior knowledge, and consistency.';

export interface TikTokTimeInput {
  habitOpen: boolean;
  languageOpen: boolean;
  activityOpen: boolean;
  contentOpen: boolean;

  sessions: string;
  frequency: UsageFrequency;
  sessionDuration: string;
  durationUnit: TimeUnit;

  language: string;
  difficulty: LanguageDifficulty;

  activity: ActivityType;
  weight: string;
  weightUnit: WeightUnit;

  averageVideoMinutes: string;
  averagePodcastMinutes: string;
  readingPagesPerHour: string;
}

export interface TikTokTimeResult {
  dailyMinutes: number;
  weeklyMinutes: number;
  monthlyMinutes: number;
  yearlyMinutes: number;
  yearlyHours: number;

  dailyLabel: string;
  weeklyLabel: string;
  monthlyLabel: string;
  yearlyLabel: string;

  language: string;
  difficulty: LanguageDifficulty;
  languageBenchmarkHours: number;
  languageStudyHoursYear: number;
  languageProgressPercent: number;
  languageDailyMinutes: number;

  activity: ActivityType;
  met: number;
  weightKg: number;
  caloriesDaily: number;
  caloriesWeekly: number;
  caloriesYearly: number;
  illustrativeKgYear: number;

  videosDaily: number;
  podcastsDaily: number;
  readingPagesDaily: number;
  booksPerYear: number;

  modelNote: string;
  disclaimer: string;
}

export type TikTokFieldErrors = {
  form?: string;
  [key: string]: string | undefined;
};

export function createEmptyInput(): TikTokTimeInput {
  return {
    habitOpen: true,
    languageOpen: true,
    activityOpen: false,
    contentOpen: false,
    sessions: '3',
    frequency: 'daily',
    sessionDuration: '25',
    durationUnit: 'minutes',
    language: 'Spanish',
    difficulty: 'medium',
    activity: 'walking',
    weight: '70',
    weightUnit: 'kg',
    averageVideoMinutes: '20',
    averagePodcastMinutes: '45',
    readingPagesPerHour: '40',
  };
}

export function createBlankInput(): TikTokTimeInput {
  return {
    ...createEmptyInput(),
    sessions: '',
    sessionDuration: '',
    weight: '',
    averageVideoMinutes: '',
    averagePodcastMinutes: '',
    readingPagesPerHour: '',
  };
}
