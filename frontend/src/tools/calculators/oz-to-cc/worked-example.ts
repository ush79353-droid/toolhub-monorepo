/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 US fluid ounces to cc',
  inputs: {
    source: 'oz' as const,
    system: 'us' as const,
    oz: 8,
    cc: null,
  },
  outputs: {
    oz: 8,
    cc: 236.5882365,
    explanation: '8 US fl oz × 29.5735295625 = 236.5882365 cc',
  },
  prose:
    '8 US fluid ounces equals 236.5882365 cc.',
} as const;
