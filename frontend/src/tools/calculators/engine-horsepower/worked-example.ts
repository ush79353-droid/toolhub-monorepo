/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Horsepower from quarter-mile ET',
  inputs: {
    weightLb: 5000,
    etSeconds: 20,
  },
  outputs: {
    horsepower: 123.528681640625,
    display: '123.529',
    summaryText: 'Estimated engine horsepower (ET): 123.529 HP',
  },
  prose:
    'A 5,000 lb vehicle with a 20-second quarter-mile ET estimates about 123.529 HP.',
} as const;
