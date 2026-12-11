/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Portfolio vs benchmark with tracking error',
  inputs: {
    beginningValue: 100000,
    endingValue: 112000,
    benchmarkReturnPercent: 8,
    trackingErrorPercent: 5,
  },
  outputs: {
    portfolioReturnPercent: 12,
    informationRatio: 0.8,
    formattedPortfolioReturn: '12',
    formattedInformationRatio: '0.8',
  },
  prose:
    'A portfolio that grows from 100,000 to 112,000 returns 12%; against an 8% benchmark with 5% tracking error, the information ratio is 0.8.',
} as const;
