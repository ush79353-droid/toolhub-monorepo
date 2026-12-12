/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mixed-unit T/E2 index from 500 ng/dL and 25 pg/mL',
  inputs: {
    testosterone: '500',
    testosteroneUnit: 'ng_dl' as const,
    estradiol: '25',
    estradiolUnit: 'pg_ml' as const,
  },
  outputs: {
    ratio: 20,
    formattedRatio: '20',
  },
  prose:
    'With testosterone 500 ng/dL and estradiol 25 pg/mL, the mixed-unit T/E2 index is 20.',
} as const;
