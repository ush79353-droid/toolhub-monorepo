/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LMP Jan 1, 2024 as of June 1, 2024',
  inputs: {
    lmpIso: '2024-01-01',
    dueIso: null,
    asOfIso: '2024-06-01',
  },
  outputs: {
    mode: 'lmp' as const,
    dueDateIso: '2024-10-07',
    elapsedDays: 152,
    completedWeeks: 21,
    remainingDaysInWeek: 5,
    gestationalLabel: '21 weeks and 5 days',
    daysRemaining: 128,
    status: 'remaining' as const,
    primaryLabel: '128 days remaining',
    progressPercent: 54.3,
    eddComputedFromLmp: true,
  },
  prose:
    'From an LMP of January 1, 2024, the estimated due date is October 7, 2024; as of June 1, 2024 that is 21 weeks and 5 days with 128 days remaining.',
} as const;
