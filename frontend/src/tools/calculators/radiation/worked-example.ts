/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '250 mGy absorbed dose conversion',
  inputs: {
    value: 250,
    unit: 'milliGray' as const,
  },
  outputs: {
    gray: 0.25,
    milliGray: 250,
    rad: 25,
  },
  prose:
    'An absorbed dose of 250 mGy equals 0.25 Gy or 25 rad.',
} as const;
