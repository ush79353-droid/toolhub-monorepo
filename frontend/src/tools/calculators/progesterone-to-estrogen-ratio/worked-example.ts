/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pg/E2 ratio from ng/mL progesterone and pg/mL estradiol',
  inputs: {
    progesterone: '10',
    progesteroneUnit: 'ng_ml' as const,
    estradiol: '100',
    estradiolUnit: 'pg_ml' as const,
  },
  outputs: {
    ratio: 100,
    formattedRatio: '100',
  },
  prose:
    'With progesterone 10 ng/mL and estradiol 100 pg/mL, the mass-normalized Pg/E2 ratio is 100.',
} as const;
