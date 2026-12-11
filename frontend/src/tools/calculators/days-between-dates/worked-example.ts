/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Days from July 4 to July 26, 2026 (exclusive)',
  inputs: {
    fromIso: '2026-07-04',
    toIso: '2026-07-26',
    includeEndDate: false,
    unit: 'days' as const,
  },
  outputs: {
    signedDays: 22,
    absoluteDays: 22,
    exclusiveSignedDays: 22,
    direction: 'forward',
    convertedValue: 22,
    completedWeeks: 3,
    remainingDays: 1,
    primaryLabel: '22 days',
    fromLabel: 'July 4, 2026',
    toLabel: 'July 26, 2026',
    countingLabel: 'Exclusive (starting day not counted)',
  },
  prose:
    'From July 4, 2026 to July 26, 2026 (exclusive end date) there are 22 days.',
} as const;
