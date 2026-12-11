/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two contracts, 10-point move at $5 per point',
  inputs: {
    tickValue: 1.25,
    ticksPerPoint: 4,
    buyingPrice: 4500,
    sellingPrice: 4510,
    numberOfContracts: 2,
  },
  outputs: {
    pointValue: 5,
    numberOfPoints: 10,
    longProfitLoss: 100,
    shortProfitLoss: -100,
  },
  prose:
    'With a $1.25 tick and 4 ticks per point, each point is worth $5; a 10-point move on 2 contracts yields $100 long profit or $100 short loss.',
} as const;
