/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 kilometer to meters',
  inputs: {
    value: 1,
    fromUnit: 'km' as const,
    toUnit: 'm' as const,
  },
  outputs: {
    value: 1000,
  },
  prose:
    '1 kilometer equals 1000 meters.',
} as const;
