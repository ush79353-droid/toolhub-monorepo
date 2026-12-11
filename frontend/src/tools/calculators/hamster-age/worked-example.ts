/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One-month hamster age in human years',
  inputs: {
    hamsterAgeMonths: 1,
  },
  outputs: {
    humanAgeYears: 14,
  },
  prose:
    'A hamster age of 1 month is about 14 human years on the Omni comparison chart.',
} as const;
