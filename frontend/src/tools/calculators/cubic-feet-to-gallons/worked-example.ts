/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 cubic foot to US gallons',
  inputs: {
    source: 'cubicFeet' as const,
    value: 1,
    gallonUnit: 'us' as const,
  },
  outputs: {
    cubicFeet: 1,
    gallons: 7.48051948051948,
    gallonUnit: 'us' as const,
    explanation: '1 ft³ → 7.480519480519 US gal',
  },
  prose:
    '1 cubic foot equals 7.48051948051948 US gallons.',
} as const;
