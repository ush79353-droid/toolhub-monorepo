/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 US fl oz to US customary cups',
  inputs: {
    source: 'flOz' as const,
    flOz: 8,
    cups: null,
    flOzStandard: 'us' as const,
    cupStandard: 'usCustomary' as const,
  },
  outputs: {
    flOz: 8,
    cups: 1,
    volumeMl: 236.5882365,
  },
  prose:
    '8 US fluid ounces equals 1 US customary cup (236.5882365 mL).',
} as const;
