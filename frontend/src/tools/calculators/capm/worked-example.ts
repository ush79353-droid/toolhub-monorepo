/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CAPM expected return with beta 1.2',
  inputs: {
    riskFreeRatePercent: 4,
    marketReturnPercent: 12,
    beta: 1.2,
  },
  outputs: {
    assetRiskPremiumPercent: 9.6,
    expectedReturnPercent: 13.6,
    formattedAssetRiskPremium: '9.6',
    formattedExpectedReturn: '13.6',
  },
  prose:
    'With a 4% risk-free rate, 12% market return, and beta 1.2, the asset risk premium is 9.6% and the expected return is 13.6%.',
} as const;
