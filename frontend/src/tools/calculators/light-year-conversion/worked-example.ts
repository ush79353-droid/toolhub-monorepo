/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One light-year in kilometers',
  inputs: {
    value: 1,
    from: 'ly' as const,
    to: 'km' as const,
  },
  outputs: {
    kilometers: 9460730472580.8,
  },
  prose:
    '1 light-year equals 9460730472580.8 kilometers.',
} as const;
