/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Available pages from reading schedule',
  inputs: {
    days: 15,
    hoursPerDay: 1,
    pagesPerMinute: 0.5,
  },
  outputs: {
    availableMinutes: 900,
    availablePages: 450,
  },
  prose:
    'Reading 1 hour per day for 15 days at 0.5 pages per minute yields 900 available minutes and 450 pages.',
} as const;
