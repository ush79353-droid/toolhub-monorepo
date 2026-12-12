/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$10,000 judgment at 5% for 365 days',
  inputs: {
    judgmentAmount: 10000,
    interestRatePercent: 5,
    elapsedDays: 365,
  },
  outputs: {
    accumulatedInterest: 500,
  },
  prose:
    'A $10,000 judgment at 5% simple interest over 365 days (actual/365) accumulates $500.00 in post-judgment interest.',
} as const;
