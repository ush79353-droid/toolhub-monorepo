/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EUR/USD 90-day simple CIP forward',
  inputs: {
    spotRate: 1.1,
    annualBaseRateDecimal: 0.03,
    annualQuoteRateDecimal: 0.05,
    contractDays: 90,
    dayCountBasis: 365,
    compounding: 'simple',
  },
  outputs: {
    yearFraction: 0.2465753424657534,
    periodBaseRate: 0.0073972602739726945,
    periodQuoteRate: 0.012328767123287676,
    forwardRate: 1.1053848245852598,
    forwardPoints: 0.005384824585259684,
    forwardPremiumPercent: 0.48952950775087434,
    annualizedForwardPremiumPercent: 1.9853141147674347,
  },
  prose:
    'With spot 1.1, base 3%, quote 5%, and 90/365 simple compounding, the forward rate is about 1.105385.',
} as const;
