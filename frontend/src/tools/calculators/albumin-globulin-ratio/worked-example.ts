/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'A/G ratio from albumin and total protein',
  inputs: {
    albuminText: '4',
    totalProteinText: '7',
  },
  outputs: {
    albumin: 4,
    totalProtein: 7,
    globulin: 3,
    agRatio: 1.33,
  },
  prose:
    'With albumin 4 g/dL and total protein 7 g/dL, globulin is 3 g/dL and the A/G ratio is 1.33.',
} as const;
