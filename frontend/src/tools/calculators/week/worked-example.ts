/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weeks between Jan 1 and Jan 22, 2026',
  inputs: {
    startingDate: '2026-01-01',
    endingDate: '2026-01-22',
  },
  outputs: {
    totalDays: 21,
    completeWeeks: 3,
    remainingDays: 0,
    formattedResult: '3 weeks',
    primaryLabel: '3 weeks',
  },
  prose:
    'From January 1 through January 22, 2026, 21 elapsed days equal exactly 3 complete weeks with 0 remaining days.',
} as const;