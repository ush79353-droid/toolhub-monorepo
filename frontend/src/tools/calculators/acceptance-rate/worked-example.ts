/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Acceptance rate from total and accepted',
  inputs: {
    total: 10000,
    accepted: 1500,
  },
  outputs: {
    acceptanceRatePercent: 15,
  },
  prose:
    'With 1,500 accepted out of 10,000 applicants, the acceptance rate is 15%.',
} as const;
