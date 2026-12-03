/**
 * Social Media Time Alternatives Calculator.
 * Estimates usage and hypothetical reclaimed-time activities — not a judgment on social media.
 */

export type DurationUnit = 'days' | 'weeks' | 'months' | 'years';
export type CheckTimeUnit = 'seconds' | 'minutes' | 'hours';
export type UsageMode = 'checkins' | 'direct';
export type FitnessActivity =
  | 'walking'
  | 'running'
  | 'cycling'
  | 'yoga'
  | 'swimming'
  | 'strength'
  | 'dancing'
  | 'custom';

export const DAYS_PER_YEAR = 365.2425;

/** Approximate MET values for calorie estimates (not medical advice). */
export const FITNESS_MET: Record<Exclude<FitnessActivity, 'custom'>, number> = {
  walking: 3.5,
  running: 9.8,
  cycling: 7.5,
  yoga: 3,
  swimming: 8,
  strength: 5,
  dancing: 5.5,
};

export const MODEL_NOTE =
  'Reclaimed time is hypothetical until habits change. Social media can be social, educational, or professional—not inherently wasted. Reading, fitness, language, and music estimates are rough opportunity models, not guarantees of books finished, fluency, skill, or weight loss. Calories use approximate METs.';

export const DISCLAIMER =
  'Independent Omega Calculators tool. Not medical, mental-health, or productivity coaching advice.';

export interface SocialMediaTimeAlternativesInput {
  usageOpen: boolean;
  reclaimOpen: boolean;
  readingOpen: boolean;
  projectOpen: boolean;
  fitnessOpen: boolean;
  languageOpen: boolean;
  guitarOpen: boolean;
  customOpen: boolean;

  usageMode: UsageMode;
  checksPerDay: string;
  timePerCheck: string;
  timePerCheckUnit: CheckTimeUnit;
  directDailyMinutes: string;

  periodValue: string;
  periodUnit: DurationUnit;
  reductionPercent: string;

  allocReading: string;
  allocProject: string;
  allocFitness: string;
  allocLanguage: string;
  allocGuitar: string;
  allocCustom: string;

  readingWpm: string;
  wordsPerPage: string;
  pagesPerBook: string;

  projectHoursRequired: string;

  fitnessActivity: FitnessActivity;
  bodyWeightKg: string;
  customMet: string;
  sessionMinutes: string;

  languageLabel: string;
  languageGoalHours: string;

  guitarGoalHours: string;
  guitarSessionMinutes: string;
  guitarDaysPerWeek: string;

  customName: string;
  customSessionMinutes: string;
}

export interface SocialMediaTimeAlternativesResult {
  dailyMinutes: number;
  hoursPerWeek: number;
  hoursPerMonth: number;
  periodDays: number;
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
  totalWeeks: number;
  percentOfPeriod: number;

  reductionPercent: number;
  reclaimedMinutes: number;
  reclaimedHours: number;
  remainingMinutes: number;
  remainingHours: number;
  targetDailyMinutes: number;
  reclaimedHoursPerWeek: number;
  reclaimedHoursPerMonth: number;

  allocationTotal: number;
  unallocatedPercent: number;
  allocationOverLimit: boolean;

  readingMinutes: number;
  readingHours: number;
  readingWords: number;
  readingPages: number;
  readingBooks: number;

  projectMinutes: number;
  projectHours: number;
  projectEquivalents: number;

  fitnessMinutes: number;
  fitnessHours: number;
  fitnessSessions: number;
  fitnessCalories: number;
  fitnessMet: number;

  languageMinutes: number;
  languageHours: number;
  languageProgressPercent: number;
  languageSessions: number;

  guitarMinutes: number;
  guitarHours: number;
  guitarProgressPercent: number;
  guitarSessions: number;

  customMinutes: number;
  customHours: number;
  customSessions: number;
  customName: string;

  modelNote: string;
  disclaimer: string;
}

export type SocialMediaFieldErrors = Partial<
  Record<keyof SocialMediaTimeAlternativesInput | 'allocation', string>
>;

export function createEmptyInput(): SocialMediaTimeAlternativesInput {
  return {
    usageOpen: true,
    reclaimOpen: true,
    readingOpen: true,
    projectOpen: false,
    fitnessOpen: false,
    languageOpen: false,
    guitarOpen: false,
    customOpen: false,
    usageMode: 'checkins',
    checksPerDay: '8',
    timePerCheck: '7',
    timePerCheckUnit: 'minutes',
    directDailyMinutes: '56',
    periodValue: '1',
    periodUnit: 'years',
    reductionPercent: '50',
    allocReading: '50',
    allocProject: '15',
    allocFitness: '20',
    allocLanguage: '10',
    allocGuitar: '5',
    allocCustom: '0',
    readingWpm: '200',
    wordsPerPage: '250',
    pagesPerBook: '250',
    projectHoursRequired: '40',
    fitnessActivity: 'walking',
    bodyWeightKg: '70',
    customMet: '4',
    sessionMinutes: '30',
    languageLabel: 'Spanish',
    languageGoalHours: '100',
    guitarGoalHours: '50',
    guitarSessionMinutes: '30',
    guitarDaysPerWeek: '5',
    customName: 'Meditation',
    customSessionMinutes: '20',
  };
}

export function createBlankInput(): SocialMediaTimeAlternativesInput {
  return {
    ...createEmptyInput(),
    checksPerDay: '',
    timePerCheck: '',
    directDailyMinutes: '',
    periodValue: '',
    reductionPercent: '',
    allocReading: '',
    allocProject: '',
    allocFitness: '',
    allocLanguage: '',
    allocGuitar: '',
    allocCustom: '',
    readingWpm: '',
    wordsPerPage: '',
    pagesPerBook: '',
    projectHoursRequired: '',
    bodyWeightKg: '',
    customMet: '',
    sessionMinutes: '',
    languageGoalHours: '',
    guitarGoalHours: '',
    guitarSessionMinutes: '',
    guitarDaysPerWeek: '',
    customSessionMinutes: '',
  };
}

export const EXAMPLE_PATCH: Partial<SocialMediaTimeAlternativesInput> = {
  usageMode: 'checkins',
  checksPerDay: '8',
  timePerCheck: '7',
  timePerCheckUnit: 'minutes',
  periodValue: '30',
  periodUnit: 'days',
  reductionPercent: '50',
  allocReading: '50',
  allocProject: '0',
  allocFitness: '0',
  allocLanguage: '0',
  allocGuitar: '0',
  allocCustom: '0',
  readingWpm: '200',
  wordsPerPage: '250',
  pagesPerBook: '250',
};
