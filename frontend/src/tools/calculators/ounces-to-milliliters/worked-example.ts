/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 US fluid ounce to milliliters',
  inputs: {
    source: 'oz' as const,
    system: 'us' as const,
    oz: 1,
    ml: null,
  },
  outputs: {
    source: 'oz' as const,
    system: 'us' as const,
    oz: 1,
    ml: 29.5735295625,
    explanation: '1 US fl oz × 29.5735295625 = 29.5735295625 mL',
  },
  prose:
    '1 US fluid ounce converts to 29.5735295625 mL.',
} as const;
