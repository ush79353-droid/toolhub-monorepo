/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gregorian Easter Sunday 2016',
  inputs: {
    year: 2016,
  },
  outputs: {
    year: 2016,
    month: 3,
    day: 27,
    iso: '2016-03-27',
  },
  prose:
    'In 2016, Western Gregorian Easter Sunday falls on March 27 (2016-03-27).',
} as const;
