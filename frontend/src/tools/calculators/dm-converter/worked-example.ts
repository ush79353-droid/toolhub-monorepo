/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 decimeter to meters',
  inputs: {
    value: 1,
    fromUnit: 'dm' as const,
    toUnit: 'm' as const,
  },
  outputs: {
    result: 0.1,
  },
  prose: '1 dm equals 0.1 m.',
} as const;
