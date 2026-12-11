/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Engagement rate by reach',
  inputs: {
    engagements: 250,
    reach: 5000,
  },
  outputs: {
    ratePercent: 5,
    display: '5.00%',
  },
  prose:
    '250 engagements on a post that reached 5,000 people is an engagement rate of 5.00%.',
} as const;
