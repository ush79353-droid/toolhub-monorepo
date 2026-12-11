/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Uptrend retracement from 100 to 200',
  inputs: {
    lowPrice: 100,
    highPrice: 200,
    trend: 'uptrend' as const,
    levelType: 'retracement' as const,
  },
  outputs: {
    priceDifference: 100,
    levels: [
      { ratio: 0, price: 200 },
      { ratio: 0.236, price: 176.4 },
      { ratio: 0.382, price: 161.8 },
      { ratio: 0.5, price: 150 },
      { ratio: 0.618, price: 138.2 },
      { ratio: 0.764, price: 123.6 },
      { ratio: 0.786, price: 121.39999999999999 },
      { ratio: 1, price: 100 },
    ],
  },
  prose:
    'For an uptrend from low 100 to high 200, the 61.8% retracement level is 138.2.',
} as const;
