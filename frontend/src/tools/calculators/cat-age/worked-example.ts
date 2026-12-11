/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One cat year to human years',
  inputs: {
    catYears: 1,
  },
  outputs: {
    humanYears: 15,
  },
  prose:
    'A 1-year-old cat is about 15 human years old on the standard age chart.',
} as const;
