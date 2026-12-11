/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10-day sprint, 100 points, day 0 (ideal line only)',
  inputs: {
    sprintDuration: 10,
    totalStoryPoints: 100,
    dailyBurn: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actualThroughDay: 0,
  },
  outputs: {
    totalBurned: 0,
    remainingPoints: 100,
    actualThroughDay: 0,
    day0IdealRemaining: 100,
    day0ActualRemaining: 100,
    day10IdealRemaining: 0,
  },
  prose:
    'A 10-day sprint with 100 story points starts at day 0 with 100 points remaining on both the ideal and actual lines, ending at 0 ideal remaining on day 10.',
} as const;
