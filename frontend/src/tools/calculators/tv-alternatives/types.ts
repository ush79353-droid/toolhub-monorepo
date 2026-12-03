/**
 * TV Alternatives Calculator — reclaimed-time opportunity estimates.
 * TV is not inherently harmful; entertainment and rest can be valuable.
 */

export type ReductionMode = 'stop' | 'hours' | 'percentage';
export type PlanMode = 'explore' | 'allocate';
export type WeightUnit = 'kg' | 'lb';
export type CyclingIntensity = 'leisure' | 'moderate' | 'vigorous';
export type WalkJogActivity =
  | 'slow-walk'
  | 'normal-walk'
  | 'brisk-walk'
  | 'light-jog'
  | 'jog'
  | 'run';

/** Planning weeks per year. */
export const WEEKS_PER_YEAR = 52;
export const LB_PER_KG = 2.2046226218;
/** Illustrative energy-balance constant — not a clinical prediction. */
export const KCAL_PER_KG_EQUIV = 7700;
/** Approximate sedentary TV-watching MET (Compendium-style estimate). */
export const TV_BASELINE_MET = 1.3;

/** Approximate MET values — estimates, not medical advice. */
export const CYCLING_MET: Record<CyclingIntensity, number> = {
  leisure: 4,
  moderate: 6.8,
  vigorous: 10,
};

export const WALK_JOG_MET: Record<WalkJogActivity, number> = {
  'slow-walk': 2,
  'normal-walk': 3.5,
  'brisk-walk': 4.3,
  'light-jog': 7,
  jog: 8,
  run: 9.8,
};

export const MODEL_NOTE =
  'Reclaimed time is hypothetical until habits change. TV watching can be restful or social—not inherently wasted. MET calorie figures are approximate gross or incremental estimates, not lab measurements. The 7,700 kcal/kg figure is an illustrative energy equivalent, not guaranteed weight loss. Longevity associations are population-level research topics—this tool does not predict individual lifespan.';

export const DISCLAIMER =
  'Independent Omega Calculators tool. Not medical, dietary, or longevity advice.';

export const HEALTH_NOTE =
  'Physical activity is associated with better population health outcomes in many studies, but associations are not individual guarantees. Age, genetics, diet, sleep, and medical conditions matter. This calculator does not estimate extra years of life.';

export interface TVAlternativesInput {
  habitsOpen: boolean;
  personalOpen: boolean;
  activitiesOpen: boolean;
  readingOpen: boolean;
  learningOpen: boolean;

  dailyTVHours: string;
  tvDaysPerWeek: string;
  reductionMode: ReductionMode;
  reductionHours: string;
  reductionPercentage: string;

  planMode: PlanMode;
  allocCycling: string;
  allocWalkJog: string;
  allocReading: string;
  allocLearning: string;
  allocCustom: string;

  weight: string;
  weightUnit: WeightUnit;
  age: string;
  country: string;
  lifeExpectancy: string;

  cyclingIntensity: CyclingIntensity;
  walkJogActivity: WalkJogActivity;

  readingWpm: string;
  wordsPerPage: string;
  pagesPerBook: string;

  learningHoursPerProject: string;
  customActivityName: string;
}

export interface ActivityCalorieBreakdown {
  hoursPerWeek: number;
  grossWeeklyKcal: number;
  incrementalWeeklyKcal: number;
  incrementalYearlyKcal: number;
  theoreticalKgEquivYear: number;
  met: number;
}

export interface TVAlternativesResult {
  weeklyTVHours: number;
  yearlyTVHours: number;
  reductionPercentEffective: number;
  reclaimedWeeklyHours: number;
  reclaimedMonthlyHours: number;
  reclaimedYearlyHours: number;
  reclaimedFullDays: number;

  planMode: PlanMode;
  allocationTotal: number;
  allocationOverLimit: boolean;
  unallocatedPercent: number;

  cyclingHoursWeek: number;
  walkJogHoursWeek: number;
  readingHoursWeek: number;
  learningHoursWeek: number;
  customHoursWeek: number;

  cycling: ActivityCalorieBreakdown | null;
  walkJog: ActivityCalorieBreakdown | null;

  /** Explore mode: all reclaim on each activity independently */
  exploreCycling: ActivityCalorieBreakdown | null;
  exploreWalkJog: ActivityCalorieBreakdown | null;
  exploreReadingBooksYear: number;
  exploreLearningProjectsYear: number;

  readingWordsWeek: number;
  readingPagesWeek: number;
  booksPerWeek: number;
  booksPerMonth: number;
  booksPerYear: number;

  learningHoursYear: number;
  learningProjectsPerYear: number;

  weightKg: number | null;
  age: number | null;
  country: string;
  lifeExpectancy: number | null;
  customActivityName: string;

  healthNote: string;
  modelNote: string;
  disclaimer: string;
}

export type TVFieldErrors = Partial<
  Record<keyof TVAlternativesInput | 'allocation', string>
>;

export function createEmptyInput(): TVAlternativesInput {
  return {
    habitsOpen: true,
    personalOpen: false,
    activitiesOpen: true,
    readingOpen: true,
    learningOpen: true,
    dailyTVHours: '3',
    tvDaysPerWeek: '7',
    reductionMode: 'stop',
    reductionHours: '1',
    reductionPercentage: '50',
    planMode: 'explore',
    allocCycling: '25',
    allocWalkJog: '25',
    allocReading: '30',
    allocLearning: '20',
    allocCustom: '0',
    weight: '70',
    weightUnit: 'kg',
    age: '',
    country: '',
    lifeExpectancy: '',
    cyclingIntensity: 'moderate',
    walkJogActivity: 'brisk-walk',
    readingWpm: '200',
    wordsPerPage: '250',
    pagesPerBook: '240',
    learningHoursPerProject: '40',
    customActivityName: 'Rest / hobby',
  };
}

export function createBlankInput(): TVAlternativesInput {
  return {
    ...createEmptyInput(),
    dailyTVHours: '',
    tvDaysPerWeek: '',
    reductionHours: '',
    reductionPercentage: '',
    allocCycling: '',
    allocWalkJog: '',
    allocReading: '',
    allocLearning: '',
    allocCustom: '',
    weight: '',
    age: '',
    country: '',
    lifeExpectancy: '',
    readingWpm: '',
    wordsPerPage: '',
    pagesPerBook: '',
    learningHoursPerProject: '',
  };
}

export const EXAMPLE_PATCH: Partial<TVAlternativesInput> = {
  dailyTVHours: '3',
  tvDaysPerWeek: '7',
  reductionMode: 'stop',
  planMode: 'explore',
  readingWpm: '200',
  wordsPerPage: '250',
  pagesPerBook: '240',
  weight: '70',
  weightUnit: 'kg',
};
