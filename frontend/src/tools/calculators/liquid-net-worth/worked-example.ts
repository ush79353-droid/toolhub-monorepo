/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Liquid net worth from assets minus liabilities',
  inputs: {
    totalLiquidAssets: 50000,
    totalLiabilities: 12000,
    currency: 'USD' as const,
  },
  outputs: {
    liquidNetWorth: 38000,
    currency: 'USD' as const,
  },
  prose:
    'With $50,000 in liquid assets and $12,000 in liabilities, liquid net worth is $38,000.',
} as const;
