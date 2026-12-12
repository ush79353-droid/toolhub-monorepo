/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 women × 12 months, 2 pregnancies',
  inputs: {
    women: 100,
    durationMonths: 12,
    pregnancies: 2,
  },
  outputs: {
    pearlIndex: 2,
    womanYears: 100,
    womanMonths: 1200,
  },
  prose:
    'With 100 women followed for 12 months and 2 pregnancies, the Pearl Index is 2 per 100 woman-years.',
} as const;
