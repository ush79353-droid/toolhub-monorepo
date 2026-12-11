/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30 mL to US tablespoons',
  inputs: {
    milliliters: 30,
    units: {
      milliliters: 'mL' as const,
      tablespoons: 'usTbsp' as const,
      other: 'usCup' as const,
    },
  },
  outputs: {
    milliliters: 30,
    values: {
      milliliters: 30,
      tablespoons: 2.0288413621105796,
      other: 0.12680258513191123,
    },
    usTablespoons: 2.02884136211058,
    metricTablespoons: 2,
  },
  prose:
    '30 mL equals 2.0288413621105796 US tbsp (2 metric tbsp).',
} as const;
