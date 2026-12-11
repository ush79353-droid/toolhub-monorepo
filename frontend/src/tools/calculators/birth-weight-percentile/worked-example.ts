/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2360 g at 35 weeks 4 days',
  inputs: {
    weeks: 35,
    days: 4,
    weightGrams: 2360,
    weightUnit: 'g' as const,
  },
  outputs: {
    gestationalDay: 249,
    bandKind: 'between' as const,
    lowerPercentile: 10,
    upperPercentile: 25,
    exactPercentile: null,
    headline: 'Between 10th and 25th percentile.',
    thresholdsGrams: {
      5: 2191.1428571428573,
      10: 2287.285714285714,
      25: 2457.285714285714,
      50: 2660.714285714286,
      75: 2881.4285714285716,
      95: 3230.714285714286,
    },
  },
  prose:
    'A birth weight of 2360 g at 35 weeks 4 days falls between the 10th and 25th FMF percentiles (thresholds about 2287 g and 2457 g).',
} as const;
