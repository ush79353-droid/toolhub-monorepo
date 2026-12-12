/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Stop all TV and reclaim 3 h/day',
  inputs: {
    dailyTVHours: '3',
    tvDaysPerWeek: '7',
    reductionMode: 'stop' as const,
    planMode: 'explore' as const,
    readingWpm: '200',
    wordsPerPage: '250',
    pagesPerBook: '240',
    weight: '70',
    weightUnit: 'kg' as const,
  },
  outputs: {
    weeklyTVHours: 21,
    reclaimedWeeklyHours: 21,
    reclaimedYearlyHours: 1092,
    reclaimedFullDays: 45.5,
    booksPerYear: 218.4,
  },
  prose:
    'Watching 3 hours a day on all 7 days (21 h/week) and stopping entirely reclaims 1,092 hours per year—about 45.5 full days—enough reading pace for roughly 218.4 books per year.',
} as const;