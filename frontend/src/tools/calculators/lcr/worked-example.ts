/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Liquidity coverage ratio above 100%',
  inputs: {
    highQualityLiquidAssets: 1750000,
    netCashOutflows30Days: 1500000,
  },
  outputs: {
    lcrPercent: 116.66666666666667,
  },
  prose:
    'With HQLA of 1,750,000 and net cash outflows of 1,500,000, the liquidity coverage ratio is 116.66666666666667%.',
} as const;
