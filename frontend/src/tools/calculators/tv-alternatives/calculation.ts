import {
  CYCLING_MET,
  DISCLAIMER,
  HEALTH_NOTE,
  KCAL_PER_KG_EQUIV,
  LB_PER_KG,
  MODEL_NOTE,
  TV_BASELINE_MET,
  WALK_JOG_MET,
  WEEKS_PER_YEAR,
  type ActivityCalorieBreakdown,
  type CyclingIntensity,
  type PlanMode,
  type ReductionMode,
  type TVAlternativesResult,
  type WalkJogActivity,
  type WeightUnit,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function weightToKg(value: number, unit: WeightUnit): number {
  if (!Number.isFinite(value) || value <= 0) throw new Error('Invalid weight');
  return unit === 'lb' ? value / LB_PER_KG : value;
}

export function calculateWeeklyTVHours(
  dailyHours: number,
  daysPerWeek: number
): number {
  if (
    !Number.isFinite(dailyHours) ||
    dailyHours < 0 ||
    dailyHours > 24 ||
    !Number.isFinite(daysPerWeek) ||
    daysPerWeek < 0 ||
    daysPerWeek > 7
  ) {
    throw new Error('Invalid TV watching inputs');
  }
  return dailyHours * daysPerWeek;
}

export function calculateReclaimedWeeklyHours(args: {
  weeklyTVHours: number;
  reductionMode: ReductionMode;
  reductionHours: number;
  reductionPercentage: number;
  tvDaysPerWeek: number;
}): number {
  const { weeklyTVHours, reductionMode, reductionHours, reductionPercentage, tvDaysPerWeek } =
    args;
  if (!Number.isFinite(weeklyTVHours) || weeklyTVHours < 0) {
    throw new Error('Invalid weekly TV hours');
  }
  switch (reductionMode) {
    case 'stop':
      return weeklyTVHours;
    case 'hours': {
      if (!(reductionHours >= 0)) throw new Error('Invalid reduction hours');
      const capped = Math.min(
        reductionHours * tvDaysPerWeek,
        weeklyTVHours
      );
      return capped;
    }
    case 'percentage': {
      if (reductionPercentage < 0 || reductionPercentage > 100) {
        throw new Error('Invalid reduction percentage');
      }
      return (weeklyTVHours * reductionPercentage) / 100;
    }
  }
}

export function calculateReclaimedMonthlyHours(weekly: number): number {
  return (weekly * WEEKS_PER_YEAR) / 12;
}

export function calculateReclaimedYearlyHours(weekly: number): number {
  return weekly * WEEKS_PER_YEAR;
}

export function calculateReclaimedDays(yearlyHours: number): number {
  return yearlyHours / 24;
}

export function calculateGrossActivityCalories(
  met: number,
  weightKg: number,
  hours: number
): number {
  if (!(met > 0) || !(weightKg > 0) || !(hours >= 0)) {
    throw new Error('Invalid calorie inputs');
  }
  return met * weightKg * hours;
}

export function calculateIncrementalActivityCalories(
  activityMet: number,
  weightKg: number,
  hours: number,
  baselineMet = TV_BASELINE_MET
): number {
  if (!(activityMet > 0) || !(weightKg > 0) || !(hours >= 0)) {
    throw new Error('Invalid incremental calorie inputs');
  }
  const delta = Math.max(0, activityMet - baselineMet);
  return delta * weightKg * hours;
}

export function calculateTheoreticalEnergyEquivalent(
  incrementalKcal: number
): number {
  if (!Number.isFinite(incrementalKcal) || incrementalKcal < 0) {
    throw new Error('Invalid energy equivalent');
  }
  return incrementalKcal / KCAL_PER_KG_EQUIV;
}

export function activityBreakdown(
  hoursPerWeek: number,
  met: number,
  weightKg: number | null
): ActivityCalorieBreakdown | null {
  if (!(hoursPerWeek >= 0) || weightKg == null || !(weightKg > 0)) return null;
  const grossWeeklyKcal = calculateGrossActivityCalories(
    met,
    weightKg,
    hoursPerWeek
  );
  const incrementalWeeklyKcal = calculateIncrementalActivityCalories(
    met,
    weightKg,
    hoursPerWeek
  );
  const incrementalYearlyKcal = incrementalWeeklyKcal * WEEKS_PER_YEAR;
  return {
    hoursPerWeek: round2(hoursPerWeek),
    grossWeeklyKcal: round2(grossWeeklyKcal),
    incrementalWeeklyKcal: round2(incrementalWeeklyKcal),
    incrementalYearlyKcal: round2(incrementalYearlyKcal),
    theoreticalKgEquivYear: round2(
      calculateTheoreticalEnergyEquivalent(incrementalYearlyKcal)
    ),
    met: round2(met),
  };
}

export function calculateReadingWords(
  hours: number,
  wpm: number
): number {
  if (!(hours >= 0) || !(wpm > 0)) throw new Error('Invalid reading inputs');
  return hours * 60 * wpm;
}

export function calculateReadingPages(
  words: number,
  wordsPerPage: number
): number {
  if (!(words >= 0) || !(wordsPerPage > 0)) {
    throw new Error('Invalid pages inputs');
  }
  return words / wordsPerPage;
}

export function calculateBooksCompleted(
  pages: number,
  pagesPerBook: number
): number {
  if (!(pages >= 0) || !(pagesPerBook > 0)) {
    throw new Error('Invalid books inputs');
  }
  return pages / pagesPerBook;
}

export function calculateLearningProjects(
  hours: number,
  hoursPerProject: number
): number {
  if (!(hours >= 0) || !(hoursPerProject > 0)) {
    throw new Error('Invalid learning inputs');
  }
  return hours / hoursPerProject;
}

export function validateTimeAllocations(parts: number[]): {
  total: number;
  overLimit: boolean;
  unallocated: number;
} {
  const total = parts.reduce((s, n) => s + n, 0);
  return {
    total,
    overLimit: total > 100 + 1e-9,
    unallocated: Math.max(0, 100 - total),
  };
}

export function calculateAllocatedActivityHours(
  reclaimedWeekly: number,
  allocationPercent: number
): number {
  if (!(reclaimedWeekly >= 0) || allocationPercent < 0) {
    throw new Error('Invalid allocation');
  }
  return (reclaimedWeekly * allocationPercent) / 100;
}

export interface EngineInput {
  dailyTVHours: number;
  tvDaysPerWeek: number;
  reductionMode: ReductionMode;
  reductionHours: number;
  reductionPercentage: number;
  planMode: PlanMode;
  allocCycling: number;
  allocWalkJog: number;
  allocReading: number;
  allocLearning: number;
  allocCustom: number;
  weightKg: number | null;
  age: number | null;
  country: string;
  lifeExpectancy: number | null;
  cyclingIntensity: CyclingIntensity;
  walkJogActivity: WalkJogActivity;
  readingWpm: number;
  wordsPerPage: number;
  pagesPerBook: number;
  learningHoursPerProject: number;
  customActivityName: string;
}

export function calculateTVAlternatives(
  input: EngineInput
): TVAlternativesResult {
  const weeklyTVHours = calculateWeeklyTVHours(
    input.dailyTVHours,
    input.tvDaysPerWeek
  );
  const reclaimedWeeklyHours = calculateReclaimedWeeklyHours({
    weeklyTVHours,
    reductionMode: input.reductionMode,
    reductionHours: input.reductionHours,
    reductionPercentage: input.reductionPercentage,
    tvDaysPerWeek: input.tvDaysPerWeek,
  });
  const reclaimedMonthlyHours =
    calculateReclaimedMonthlyHours(reclaimedWeeklyHours);
  const reclaimedYearlyHours =
    calculateReclaimedYearlyHours(reclaimedWeeklyHours);
  const reclaimedFullDays = calculateReclaimedDays(reclaimedYearlyHours);

  const reductionPercentEffective =
    weeklyTVHours > 0
      ? (reclaimedWeeklyHours / weeklyTVHours) * 100
      : 0;

  const allocCheck = validateTimeAllocations([
    input.allocCycling,
    input.allocWalkJog,
    input.allocReading,
    input.allocLearning,
    input.allocCustom,
  ]);

  const cycleMet = CYCLING_MET[input.cyclingIntensity];
  const walkMet = WALK_JOG_MET[input.walkJogActivity];

  let cyclingHoursWeek = 0;
  let walkJogHoursWeek = 0;
  let readingHoursWeek = 0;
  let learningHoursWeek = 0;
  let customHoursWeek = 0;

  if (input.planMode === 'allocate') {
    cyclingHoursWeek = calculateAllocatedActivityHours(
      reclaimedWeeklyHours,
      input.allocCycling
    );
    walkJogHoursWeek = calculateAllocatedActivityHours(
      reclaimedWeeklyHours,
      input.allocWalkJog
    );
    readingHoursWeek = calculateAllocatedActivityHours(
      reclaimedWeeklyHours,
      input.allocReading
    );
    learningHoursWeek = calculateAllocatedActivityHours(
      reclaimedWeeklyHours,
      input.allocLearning
    );
    customHoursWeek = calculateAllocatedActivityHours(
      reclaimedWeeklyHours,
      input.allocCustom
    );
  }

  const cycling = activityBreakdown(
    cyclingHoursWeek,
    cycleMet,
    input.weightKg
  );
  const walkJog = activityBreakdown(
    walkJogHoursWeek,
    walkMet,
    input.weightKg
  );

  const exploreCycling = activityBreakdown(
    reclaimedWeeklyHours,
    cycleMet,
    input.weightKg
  );
  const exploreWalkJog = activityBreakdown(
    reclaimedWeeklyHours,
    walkMet,
    input.weightKg
  );

  const readingHoursForCalc =
    input.planMode === 'explore' ? reclaimedWeeklyHours : readingHoursWeek;
  const learningHoursForCalc =
    input.planMode === 'explore' ? reclaimedWeeklyHours : learningHoursWeek;

  const readingWordsWeek = calculateReadingWords(
    readingHoursForCalc,
    input.readingWpm
  );
  const readingPagesWeek = calculateReadingPages(
    readingWordsWeek,
    input.wordsPerPage
  );
  const booksPerWeek = calculateBooksCompleted(
    readingPagesWeek,
    input.pagesPerBook
  );
  const booksPerYear = booksPerWeek * WEEKS_PER_YEAR;

  const learningHoursYear = learningHoursForCalc * WEEKS_PER_YEAR;
  const learningProjectsPerYear = calculateLearningProjects(
    learningHoursYear,
    input.learningHoursPerProject
  );

  const exploreReadingWords = calculateReadingWords(
    reclaimedWeeklyHours,
    input.readingWpm
  );
  const exploreReadingPages = calculateReadingPages(
    exploreReadingWords,
    input.wordsPerPage
  );
  const exploreReadingBooksYear =
    calculateBooksCompleted(exploreReadingPages, input.pagesPerBook) *
    WEEKS_PER_YEAR;
  const exploreLearningProjectsYear = calculateLearningProjects(
    reclaimedWeeklyHours * WEEKS_PER_YEAR,
    input.learningHoursPerProject
  );

  return {
    weeklyTVHours: round2(weeklyTVHours),
    yearlyTVHours: round2(weeklyTVHours * WEEKS_PER_YEAR),
    reductionPercentEffective: round2(reductionPercentEffective),
    reclaimedWeeklyHours: round2(reclaimedWeeklyHours),
    reclaimedMonthlyHours: round2(reclaimedMonthlyHours),
    reclaimedYearlyHours: round2(reclaimedYearlyHours),
    reclaimedFullDays: round2(reclaimedFullDays),

    planMode: input.planMode,
    allocationTotal: round2(allocCheck.total),
    allocationOverLimit: allocCheck.overLimit,
    unallocatedPercent: round2(allocCheck.unallocated),

    cyclingHoursWeek: round2(cyclingHoursWeek),
    walkJogHoursWeek: round2(walkJogHoursWeek),
    readingHoursWeek: round2(
      input.planMode === 'explore' ? reclaimedWeeklyHours : readingHoursWeek
    ),
    learningHoursWeek: round2(
      input.planMode === 'explore' ? reclaimedWeeklyHours : learningHoursWeek
    ),
    customHoursWeek: round2(customHoursWeek),

    cycling,
    walkJog,
    exploreCycling,
    exploreWalkJog,
    exploreReadingBooksYear: round2(exploreReadingBooksYear),
    exploreLearningProjectsYear: round2(exploreLearningProjectsYear),

    readingWordsWeek: round2(readingWordsWeek),
    readingPagesWeek: round2(readingPagesWeek),
    booksPerWeek: round2(booksPerWeek),
    booksPerMonth: round2(booksPerWeek * (WEEKS_PER_YEAR / 12)),
    booksPerYear: round2(booksPerYear),

    learningHoursYear: round2(learningHoursYear),
    learningProjectsPerYear: round2(learningProjectsPerYear),

    weightKg: input.weightKg != null ? round2(input.weightKg) : null,
    age: input.age,
    country: input.country,
    lifeExpectancy: input.lifeExpectancy,
    customActivityName: input.customActivityName.trim() || 'Custom activity',

    healthNote: HEALTH_NOTE,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: TVAlternativesResult,
  url: string
): string {
  return [
    'TV Alternatives Calculator — Omega Calculators',
    `Weekly TV: ${result.weeklyTVHours} h · reclaim ${result.reclaimedWeeklyHours} h/week (${result.reclaimedYearlyHours} h/year ≈ ${result.reclaimedFullDays} days)`,
    `Mode: ${result.planMode}`,
    result.exploreCycling
      ? `Explore cycling (all reclaim): ~${result.exploreCycling.incrementalWeeklyKcal} kcal/week incremental · ~${result.exploreCycling.theoreticalKgEquivYear} kg energy-equiv/year (illustrative)`
      : 'Cycling calories: enter weight for estimates',
    `Reading (current mode): ~${result.booksPerYear} books/year`,
    `Learning (current mode): ~${result.learningProjectsPerYear} projects/year`,
    result.healthNote,
    result.modelNote,
    result.disclaimer,
    url,
  ].join('\n');
}
