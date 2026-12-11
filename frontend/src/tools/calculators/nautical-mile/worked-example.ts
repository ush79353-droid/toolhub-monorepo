/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 nautical mile in kilometers',
  inputs: {
    nauticalMiles: 1,
  },
  outputs: {
    kilometers: 1.852,
  },
  prose:
    '1 nautical mile equals 1.852 kilometers.',
} as const;
