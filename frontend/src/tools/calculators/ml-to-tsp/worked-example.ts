/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 mL to US teaspoons',
  inputs: {
    milliliters: 10,
    units: {
      milliliters: 'mL' as const,
      teaspoons: 'usTsp' as const,
    },
  },
  outputs: {
    milliliters: 10,
    values: {
      milliliters: 10,
      teaspoons: 2.02884136211058,
    },
    usTeaspoons: 2.0288413621105796,
    metricTeaspoons: 2,
  },
  prose:
    '10 mL equals 2.02884136211058 US tsp (2 metric tsp).',
} as const;
