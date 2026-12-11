/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EU 42 to US men’s and women’s',
  inputs: {
    eu: 42,
  },
  outputs: {
    usMen: 9,
    usWomen: 10.5,
  },
  prose:
    'EU size 42 converts to US men’s 9 and US women’s 10.5.',
} as const;
