/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sell-through from units sold and received',
  inputs: {
    unitsSold: 150,
    unitsReceived: 200,
  },
  outputs: {
    sellThroughRatePercent: 75,
    formattedRate: '75',
  },
  prose:
    'Selling 150 of 200 units received gives a sell-through rate of 75%.',
} as const;
