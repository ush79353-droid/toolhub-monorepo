/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'lbs to pounds (same unit)',
  inputs: {
    source: 'lbs' as const,
    lbs: 22,
    pounds: null,
  },
  outputs: {
    source: 'lbs' as const,
    lbs: 22,
    pounds: 22,
    explanation: '22 lb(s) = 22 pound(s) (same unit)',
  },
  prose:
    '22 lbs equals 22 pounds because lbs and pounds are the same unit.',
} as const;
