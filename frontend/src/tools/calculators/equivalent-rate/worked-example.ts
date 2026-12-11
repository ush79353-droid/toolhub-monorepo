/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly nominal rate to quarterly equivalent',
  inputs: {
    nominalInterestRatePercent: 12,
    compoundingFrequency: 12,
    newCompoundingFrequency: 4,
  },
  outputs: {
    equivalentRatePercent: 12.120399999999965,
    aerPercent: 12.682503013196971,
    formattedEquivalentRate: '12.1204',
    formattedAer: '12.6825',
  },
  prose:
    'A 12% nominal rate compounded monthly is equivalent to 12.1204% when compounded quarterly (AER 12.6825%).',
} as const;
