/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One-day 5% parametric VaR',
  inputs: {
    portfolioValue: 100_000,
    standardDeviationPercent: 2,
    expectedReturnPercent: 0,
    timeframeAmount: 1,
    timeframeUnit: 'days' as const,
    tailProbabilityPercent: 5,
    currency: 'PKR' as const,
  },
  outputs: {
    varAmount: 3289.71,
    portfolioValue: 100000,
    standardDeviationPercent: 2,
    expectedReturnPercent: 0,
    timeframeDays: 1,
    tailProbabilityPercent: 5,
    zScore: 1.6448536269514722,
    currency: 'PKR' as const,
    formattedVar: 'PKR\u00a03,289.71',
  },
  prose:
    'A PKR 100,000 portfolio with 2% daily volatility and 0% expected return has a one-day 5% value at risk of PKR 3,289.71.',
} as const;