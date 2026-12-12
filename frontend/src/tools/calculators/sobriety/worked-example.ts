/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Six years sober on the anniversary',
  inputs: {
    sobrietyDateIso: '2020-11-25',
    currentDateIso: '2026-11-25',
  },
  outputs: {
    years: 6,
    months: 0,
    days: 0,
    totalDays: 2191,
  },
  prose:
    'From 2020-11-25 to 2026-11-25 is exactly 6 years sober — 2,191 total days.',
} as const;
