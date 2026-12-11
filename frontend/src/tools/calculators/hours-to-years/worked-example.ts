/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One Gregorian year in hours',
  inputs: {
    source: 'hours' as const,
    hours: 8765.82,
  },
  outputs: {
    hours: 8765.82,
    years: 1,
    months: 12,
    weeks: 52.1775,
    days: 365.2425,
    minutes: 525949.2,
    seconds: 31556952,
  },
  prose:
    '8765.82 hours equals 1 average Gregorian year, 12 months, 365.2425 days, 525,949.2 minutes, and 31,556,952 seconds.',
} as const;
