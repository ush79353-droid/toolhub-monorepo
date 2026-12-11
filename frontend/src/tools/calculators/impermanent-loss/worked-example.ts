/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50/50 pool when token A doubles',
  inputs: {
    weights: '50/50' as const,
    initialDeposit: 10000,
    initialPriceA: 1,
    futurePriceA: 2,
    initialPriceB: 1,
    futurePriceB: 1,
    currency: 'PKR' as const,
  },
  outputs: {
    hodlValue: 15000,
    poolValue: 14142.14,
    impermanentLossPercent: -5.72,
    netLossVsHolding: 857.86,
    formattedImpermanentLoss: '-5.72',
  },
  prose:
    'A 50/50 deposit of 10000 where token A doubles leaves a pool value of 14142.14 versus a hold value of 15000, an impermanent loss of -5.72% (857.86).',
} as const;
