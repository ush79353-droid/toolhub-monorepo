/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2.5 pounds to ounces and mixed weight',
  inputs: {
    source: 'pounds' as const,
    pounds: 2.5,
    ounces: null,
    mixedPounds: null,
    mixedOunces: null,
    metric: null,
    metricUnit: 'g' as const,
    stones: null,
  },
  outputs: {
    totalOunces: 40,
    decimalPounds: 2.5,
    mixedPounds: 2,
    mixedOunces: 8,
    grams: 1133.980925,
  },
  prose:
    '2.5 lb equals 40 oz, or 2 lb 8 oz, which is about 1133.980925 g.',
} as const;
