/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8×7 min checks, 30 days, 50% reclaim to reading',
  inputs: {
    dailyMinutes: 56,
    periodDays: 30,
    reductionPercent: 50,
    allocReading: 50,
    allocProject: 0,
    allocFitness: 0,
    allocLanguage: 0,
    allocGuitar: 0,
    allocCustom: 0,
    readingWpm: 200,
    wordsPerPage: 250,
    pagesPerBook: 250,
    projectHoursRequired: 40,
    fitnessActivity: 'walking' as const,
    bodyWeightKg: 70,
    customMet: 4,
    sessionMinutes: 30,
    languageGoalHours: 100,
    guitarGoalHours: 50,
    guitarSessionMinutes: 30,
    customName: 'Meditation',
    customSessionMinutes: 20,
  },
  outputs: {
    totalMinutes: 1680,
    totalHours: 28,
    reclaimedMinutes: 840,
    reclaimedHours: 14,
    readingMinutes: 420,
    readingHours: 7,
    readingPages: 336,
    readingBooks: 1.34,
  },
  prose:
    'Eight 7-minute checks per day over 30 days is 1,680 minutes (28 hours); reclaiming 50% frees 840 minutes (14 hours), and allocating half of that to reading at 200 WPM yields about 336 pages or 1.34 books.',
} as const;
