/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '48 hours to days',
  inputs: {
    source: 'hours' as const,
    hours: 48,
  },
  outputs: {
    hours: 48,
    days: 2,
    years: 0.005475814013977016,
    months: 0.06570976816772418,
    weeks: 0.2857142857142857,
    minutes: 2880,
    seconds: 172800,
    dayFractionLabel: '2',
  },
  prose:
    '48 hours equals 2 days (2 as a day fraction), 2,880 minutes, and 172,800 seconds.',
} as const;
