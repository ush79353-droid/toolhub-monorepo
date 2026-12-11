/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Positive Jensen alpha over a period',
  inputs: {
    beginningValue: 10000,
    endingValue: 11500,
    riskFreeRatePercent: 4,
    beta: 1.2,
    marketReturnPercent: 11,
  },
  outputs: {
    portfolioReturnPercent: 15,
    expectedReturnPercent: 12.4,
    jensensAlphaPercent: 2.5999999999999996,
    formattedPortfolioReturn: '15',
    formattedExpectedReturn: '12.4',
    formattedJensensAlpha: '2.6',
  },
  prose:
    'A portfolio growing from 10000 to 11500 with beta 1.2, risk-free 4%, and market 11% has Jensen\'s alpha of 2.6%.',
} as const;
