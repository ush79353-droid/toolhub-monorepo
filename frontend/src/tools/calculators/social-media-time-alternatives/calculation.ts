import {
  DAYS_PER_YEAR,
  DISCLAIMER,
  FITNESS_MET,
  MODEL_NOTE,
  type CheckTimeUnit,
  type DurationUnit,
  type FitnessActivity,
  type SocialMediaTimeAlternativesResult,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

export function durationToDays(value: number, unit: DurationUnit): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error('Invalid duration');
  }
  switch (unit) {
    case 'days':
      return value;
    case 'weeks':
      return value * 7;
    case 'months':
      return value * (DAYS_PER_YEAR / 12);
    case 'years':
      return value * DAYS_PER_YEAR;
  }
}

export function toMinutes(value: number, unit: CheckTimeUnit): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid time');
  }
  switch (unit) {
    case 'seconds':
      return value / 60;
    case 'minutes':
      return value;
    case 'hours':
      return value * 60;
  }
}

export function calculateDailySocialMediaMinutes(
  checksPerDay: number,
  minutesPerCheck: number
): number {
  if (
    !Number.isFinite(checksPerDay) ||
    checksPerDay < 0 ||
    !Number.isFinite(minutesPerCheck) ||
    minutesPerCheck < 0
  ) {
    throw new Error('Invalid check-in inputs');
  }
  return checksPerDay * minutesPerCheck;
}

export function calculateTotalSocialMediaTime(
  dailyMinutes: number,
  periodDays: number
): {
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
  totalWeeks: number;
  hoursPerWeek: number;
  hoursPerMonth: number;
  percentOfPeriod: number;
} {
  if (
    !Number.isFinite(dailyMinutes) ||
    dailyMinutes < 0 ||
    !Number.isFinite(periodDays) ||
    periodDays <= 0
  ) {
    throw new Error('Invalid total-time inputs');
  }
  const totalMinutes = dailyMinutes * periodDays;
  const totalHours = totalMinutes / 60;
  const totalDays = totalHours / 24;
  const totalWeeks = totalDays / 7;
  const hoursPerWeek = (dailyMinutes * 7) / 60;
  const hoursPerMonth = (dailyMinutes * (DAYS_PER_YEAR / 12)) / 60;
  const percentOfPeriod = (totalMinutes / (periodDays * 24 * 60)) * 100;
  return {
    totalMinutes,
    totalHours,
    totalDays,
    totalWeeks,
    hoursPerWeek,
    hoursPerMonth,
    percentOfPeriod,
  };
}

export function calculateReclaimedTime(
  totalMinutes: number,
  reductionPercentage: number
): {
  reclaimedMinutes: number;
  remainingMinutes: number;
} {
  if (
    !Number.isFinite(totalMinutes) ||
    totalMinutes < 0 ||
    !Number.isFinite(reductionPercentage) ||
    reductionPercentage < 0 ||
    reductionPercentage > 100
  ) {
    throw new Error('Invalid reduction inputs');
  }
  const reclaimedMinutes = (totalMinutes * reductionPercentage) / 100;
  return {
    reclaimedMinutes,
    remainingMinutes: totalMinutes - reclaimedMinutes,
  };
}

export function calculateActivityAllocation(
  reclaimedMinutes: number,
  allocationPercentage: number
): number {
  if (
    !Number.isFinite(reclaimedMinutes) ||
    reclaimedMinutes < 0 ||
    !Number.isFinite(allocationPercentage) ||
    allocationPercentage < 0
  ) {
    throw new Error('Invalid allocation');
  }
  return (reclaimedMinutes * allocationPercentage) / 100;
}

export function calculateReadingPotential(
  allocatedMinutes: number,
  wordsPerMinute: number,
  wordsPerPage: number,
  pagesPerBook: number
): {
  totalWords: number;
  estimatedPages: number;
  estimatedBooks: number;
} {
  if (
    !Number.isFinite(allocatedMinutes) ||
    allocatedMinutes < 0 ||
    !(wordsPerMinute > 0) ||
    !(wordsPerPage > 0) ||
    !(pagesPerBook > 0)
  ) {
    throw new Error('Invalid reading inputs');
  }
  const totalWords = allocatedMinutes * wordsPerMinute;
  const estimatedPages = totalWords / wordsPerPage;
  const estimatedBooks = estimatedPages / pagesPerBook;
  return { totalWords, estimatedPages, estimatedBooks };
}

export function calculateProjectTime(
  allocatedMinutes: number,
  hoursRequiredPerProject: number
): { projectHours: number; projectEquivalents: number } {
  if (
    !Number.isFinite(allocatedMinutes) ||
    allocatedMinutes < 0 ||
    !(hoursRequiredPerProject > 0)
  ) {
    throw new Error('Invalid project inputs');
  }
  const projectHours = allocatedMinutes / 60;
  return {
    projectHours,
    projectEquivalents: projectHours / hoursRequiredPerProject,
  };
}

export function resolveFitnessMet(
  activity: FitnessActivity,
  customMet: number
): number {
  if (activity === 'custom') {
    if (!(customMet > 0)) throw new Error('Invalid custom MET');
    return customMet;
  }
  return FITNESS_MET[activity];
}

export function calculateFitnessEstimate(
  allocatedMinutes: number,
  bodyWeightKg: number,
  met: number,
  sessionMinutes: number
): {
  fitnessHours: number;
  fitnessSessions: number;
  fitnessCalories: number;
} {
  if (
    !Number.isFinite(allocatedMinutes) ||
    allocatedMinutes < 0 ||
    !(bodyWeightKg > 0) ||
    !(met > 0) ||
    !(sessionMinutes > 0)
  ) {
    throw new Error('Invalid fitness inputs');
  }
  const fitnessHours = allocatedMinutes / 60;
  return {
    fitnessHours,
    fitnessSessions: allocatedMinutes / sessionMinutes,
    fitnessCalories: met * bodyWeightKg * fitnessHours,
  };
}

export function calculateLanguageStudyTime(
  allocatedMinutes: number,
  goalHours: number,
  sessionMinutes: number
): {
  languageHours: number;
  languageProgressPercent: number;
  languageSessions: number;
} {
  if (
    !Number.isFinite(allocatedMinutes) ||
    allocatedMinutes < 0 ||
    !(goalHours > 0) ||
    !(sessionMinutes > 0)
  ) {
    throw new Error('Invalid language inputs');
  }
  const languageHours = allocatedMinutes / 60;
  return {
    languageHours,
    languageProgressPercent: (languageHours / goalHours) * 100,
    languageSessions: allocatedMinutes / sessionMinutes,
  };
}

export function calculateGuitarPracticeTime(
  allocatedMinutes: number,
  goalHours: number,
  sessionMinutes: number
): {
  guitarHours: number;
  guitarProgressPercent: number;
  guitarSessions: number;
} {
  if (
    !Number.isFinite(allocatedMinutes) ||
    allocatedMinutes < 0 ||
    !(goalHours > 0) ||
    !(sessionMinutes > 0)
  ) {
    throw new Error('Invalid guitar inputs');
  }
  const guitarHours = allocatedMinutes / 60;
  return {
    guitarHours,
    guitarProgressPercent: (guitarHours / goalHours) * 100,
    guitarSessions: allocatedMinutes / sessionMinutes,
  };
}

export function calculateCustomActivitySessions(
  allocatedMinutes: number,
  sessionMinutes: number
): { customHours: number; customSessions: number } {
  if (
    !Number.isFinite(allocatedMinutes) ||
    allocatedMinutes < 0 ||
    !(sessionMinutes > 0)
  ) {
    throw new Error('Invalid custom activity inputs');
  }
  return {
    customHours: allocatedMinutes / 60,
    customSessions: allocatedMinutes / sessionMinutes,
  };
}

export interface EngineInput {
  dailyMinutes: number;
  periodDays: number;
  reductionPercent: number;
  allocReading: number;
  allocProject: number;
  allocFitness: number;
  allocLanguage: number;
  allocGuitar: number;
  allocCustom: number;
  readingWpm: number;
  wordsPerPage: number;
  pagesPerBook: number;
  projectHoursRequired: number;
  fitnessActivity: FitnessActivity;
  bodyWeightKg: number;
  customMet: number;
  sessionMinutes: number;
  languageGoalHours: number;
  guitarGoalHours: number;
  guitarSessionMinutes: number;
  customName: string;
  customSessionMinutes: number;
}

export function calculateSocialMediaTimeAlternatives(
  input: EngineInput
): SocialMediaTimeAlternativesResult {
  const totals = calculateTotalSocialMediaTime(
    input.dailyMinutes,
    input.periodDays
  );
  const reclaim = calculateReclaimedTime(
    totals.totalMinutes,
    input.reductionPercent
  );

  const allocationTotal =
    input.allocReading +
    input.allocProject +
    input.allocFitness +
    input.allocLanguage +
    input.allocGuitar +
    input.allocCustom;
  const allocationOverLimit = allocationTotal > 100 + 1e-9;
  const unallocatedPercent = Math.max(0, 100 - allocationTotal);

  const readingMinutes = calculateActivityAllocation(
    reclaim.reclaimedMinutes,
    input.allocReading
  );
  const projectMinutes = calculateActivityAllocation(
    reclaim.reclaimedMinutes,
    input.allocProject
  );
  const fitnessMinutes = calculateActivityAllocation(
    reclaim.reclaimedMinutes,
    input.allocFitness
  );
  const languageMinutes = calculateActivityAllocation(
    reclaim.reclaimedMinutes,
    input.allocLanguage
  );
  const guitarMinutes = calculateActivityAllocation(
    reclaim.reclaimedMinutes,
    input.allocGuitar
  );
  const customMinutes = calculateActivityAllocation(
    reclaim.reclaimedMinutes,
    input.allocCustom
  );

  const reading = calculateReadingPotential(
    readingMinutes,
    input.readingWpm,
    input.wordsPerPage,
    input.pagesPerBook
  );
  const project = calculateProjectTime(
    projectMinutes,
    input.projectHoursRequired
  );
  const met = resolveFitnessMet(input.fitnessActivity, input.customMet);
  const fitness = calculateFitnessEstimate(
    fitnessMinutes,
    input.bodyWeightKg,
    met,
    input.sessionMinutes
  );
  const language = calculateLanguageStudyTime(
    languageMinutes,
    input.languageGoalHours,
    input.sessionMinutes
  );
  const guitar = calculateGuitarPracticeTime(
    guitarMinutes,
    input.guitarGoalHours,
    input.guitarSessionMinutes
  );
  const custom = calculateCustomActivitySessions(
    customMinutes,
    input.customSessionMinutes
  );

  const reclaimedHours = reclaim.reclaimedMinutes / 60;
  const periodWeeks = input.periodDays / 7;
  const periodMonths = input.periodDays / (DAYS_PER_YEAR / 12);

  return {
    dailyMinutes: round2(input.dailyMinutes),
    hoursPerWeek: round2(totals.hoursPerWeek),
    hoursPerMonth: round2(totals.hoursPerMonth),
    periodDays: round4(input.periodDays),
    totalMinutes: round2(totals.totalMinutes),
    totalHours: round2(totals.totalHours),
    totalDays: round2(totals.totalDays),
    totalWeeks: round2(totals.totalWeeks),
    percentOfPeriod: round2(totals.percentOfPeriod),

    reductionPercent: round2(input.reductionPercent),
    reclaimedMinutes: round2(reclaim.reclaimedMinutes),
    reclaimedHours: round2(reclaimedHours),
    remainingMinutes: round2(reclaim.remainingMinutes),
    remainingHours: round2(reclaim.remainingMinutes / 60),
    targetDailyMinutes: round2(
      input.dailyMinutes * (1 - input.reductionPercent / 100)
    ),
    reclaimedHoursPerWeek: round2(
      periodWeeks > 0 ? reclaimedHours / periodWeeks : 0
    ),
    reclaimedHoursPerMonth: round2(
      periodMonths > 0 ? reclaimedHours / periodMonths : 0
    ),

    allocationTotal: round2(allocationTotal),
    unallocatedPercent: round2(unallocatedPercent),
    allocationOverLimit,

    readingMinutes: round2(readingMinutes),
    readingHours: round2(readingMinutes / 60),
    readingWords: round2(reading.totalWords),
    readingPages: round2(reading.estimatedPages),
    readingBooks: round2(reading.estimatedBooks),

    projectMinutes: round2(projectMinutes),
    projectHours: round2(project.projectHours),
    projectEquivalents: round2(project.projectEquivalents),

    fitnessMinutes: round2(fitnessMinutes),
    fitnessHours: round2(fitness.fitnessHours),
    fitnessSessions: round2(fitness.fitnessSessions),
    fitnessCalories: round2(fitness.fitnessCalories),
    fitnessMet: round2(met),

    languageMinutes: round2(languageMinutes),
    languageHours: round2(language.languageHours),
    languageProgressPercent: round2(language.languageProgressPercent),
    languageSessions: round2(language.languageSessions),

    guitarMinutes: round2(guitarMinutes),
    guitarHours: round2(guitar.guitarHours),
    guitarProgressPercent: round2(guitar.guitarProgressPercent),
    guitarSessions: round2(guitar.guitarSessions),

    customMinutes: round2(customMinutes),
    customHours: round2(custom.customHours),
    customSessions: round2(custom.customSessions),
    customName: input.customName.trim() || 'Custom activity',

    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SocialMediaTimeAlternativesResult,
  url: string
): string {
  return [
    'Social Media Time Alternatives — Omega Calculators',
    `Daily usage: ${result.dailyMinutes} min`,
    `Period: ${result.periodDays} days → ${result.totalHours} h total`,
    `Reduction: ${result.reductionPercent}% → reclaim ${result.reclaimedHours} h`,
    `Remaining: ${result.remainingHours} h`,
    `Reading: ${result.readingHours} h → ~${result.readingPages} pages (~${result.readingBooks} books)`,
    `Project: ${result.projectHours} h (~${result.projectEquivalents} project-equivalents)`,
    `Fitness: ${result.fitnessHours} h ≈ ${result.fitnessCalories} kcal (MET ${result.fitnessMet})`,
    `Language: ${result.languageHours} h (~${result.languageProgressPercent}% of goal)`,
    `Guitar: ${result.guitarHours} h (~${result.guitarProgressPercent}% of goal)`,
    `${result.customName}: ${result.customHours} h (~${result.customSessions} sessions)`,
    result.modelNote,
    result.disclaimer,
    url,
  ].join('\n');
}
