/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One year from Jan 1 2026 to Jan 1 2027',
  inputs: {
    startDate: '2026-01-01',
    endDate: '2027-01-01',
  },
  outputs: {
    years: 1,
    months: 0,
    days: 0,
    exclusiveDays: 365,
    primaryLabel: '1 year',
  },
  prose:
    'From 2026-01-01 to 2027-01-01 is exactly 1 year, 0 months, 0 days (365 exclusive days).',
} as const;
