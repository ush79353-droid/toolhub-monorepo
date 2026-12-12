/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sharpe from return, risk-free rate, and volatility',
  inputs: {
    investmentReturnPercent: 12,
    riskFreeReturnPercent: 4,
    standardDeviationPercent: 8,
  },
  outputs: {
    riskPremiumPercent: 8,
    sharpeRatio: 1,
    formattedRiskPremium: '8',
    formattedSharpeRatio: '1',
  },
  prose:
    'With a 12% investment return, 4% risk-free return, and 8% standard deviation, the risk premium is 8% and the Sharpe ratio is 1.',
} as const;
