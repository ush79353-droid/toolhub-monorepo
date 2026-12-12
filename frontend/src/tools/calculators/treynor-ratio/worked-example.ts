/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Portfolio up 15% with beta 1.2',
  inputs: {
    beginningValue: 10000,
    endingValue: 11500,
    riskFreeRatePercent: 4,
    beta: 1.2,
  },
  outputs: {
    portfolioReturnPercent: 15,
    treynorRatioPercent: 9.166666666666668,
    formattedPortfolioReturn: '15',
    formattedTreynorRatio: '9.1667',
  },
  prose:
    'A portfolio that grows from 10,000 to 11,500 (15% return) with a 4% risk-free rate and beta 1.2 has a Treynor ratio of 9.1667%.',
} as const;
