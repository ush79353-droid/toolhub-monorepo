/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1500-minute title at 180 min/day',
  inputs: {
    selectedIds: ['ep4'],
    viewingOrder: 'custom' as const,
    customOrder: ['ep4'],
    runtimes: { ep4: 1500 },
    mode: 'daily' as const,
    dailyWatchMinutes: 180,
    startDate: '2026-01-01',
    startTime: '10:00',
    weekdays: [true, true, true, true, true, true, true],
    breakPolicy: 'none' as const,
    breakDuration: 0,
    breakInterval: 90,
    includeSleep: false,
    sleepMinutes: 0,
    keepTitlesIntact: false,
    completedIds: [] as string[],
  },
  outputs: {
    orderedIds: ['ep4'],
    contentMinutes: 1500,
    breakMinutes: 0,
    sleepMinutes: 0,
    elapsedMinutes: 1500,
    selectedMovieCount: 1,
    requiredViewingDays: 9,
    completionDate: '2026-01-09',
    completionDateTime: '2026-01-09 11:00 UTC',
    dailyWatchMinutes: 180,
    progressPercent: 0,
    completedMinutes: 0,
    remainingMinutes: 1500,
  },
  prose:
    'A 1500-minute title watched at 180 minutes per day starting 2026-01-01 finishes in 9 viewing days on 2026-01-09.',
} as const;
