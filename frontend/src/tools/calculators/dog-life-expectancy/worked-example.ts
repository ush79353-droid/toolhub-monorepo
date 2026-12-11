/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Great Dane life expectancy',
  inputs: {
    breedId: '_T-hN-eeqJPZ0_l6nidid',
  },
  outputs: {
    breedId: '_T-hN-eeqJPZ0_l6nidid',
    breedName: 'Great Dane',
    low: 7,
    high: 10,
    rangeLabel: '7-10',
    lifeExpectancyDisplay: '7-10 years',
    interpretation:
      'Great Dane: typical life expectancy about 7-10 years.',
  },
  prose:
    'A Great Dane has a typical life expectancy of about 7-10 years.',
} as const;
