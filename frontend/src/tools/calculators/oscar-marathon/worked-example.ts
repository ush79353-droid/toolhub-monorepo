/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three-film Oscar marathon with 15-minute breaks',
  inputs: {
    selectedIds: ['platoon', 'slumdog', 'annie-hall'] as const,
    includeBreaks: true,
    breakMinutes: 15,
    mealBreaks: 'none' as const,
    dailyWatchMinutes: 195,
    startDate: '2026-12-08',
    startTime: '18:00',
  },
  outputs: {
    selectedCount: 3,
    movieRuntimeMinutes: 333,
    betweenBreakMinutes: 30,
    mealBreakMinutes: 0,
    totalMarathonMinutes: 363,
    viewingDays: 3,
    completionDate: '2026-12-10',
  },
  prose:
    'Platoon, Slumdog Millionaire, and Annie Hall total 333 minutes of film plus 30 minutes of breaks (363 minutes overall), packing into about 3 viewing days ending 2026-12-10 at 195 minutes per day.',
} as const;
