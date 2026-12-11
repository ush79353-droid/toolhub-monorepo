/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1.375 inches to a fraction',
  inputs: {
    inches: 1.375,
    precision: 16 as const,
  },
  outputs: {
    fractionLabel: '1 3/8',
    whole: 1,
    numerator: 3,
    denominator: 8,
    roundedInches: 1.375,
    isApproximate: false,
  },
  prose:
    '1.375 inches at 1/16 precision equals the exact fraction 1 3/8 inches.',
} as const;
