/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 pounds to ounces',
  inputs: {
    source: 'pounds' as const,
    pounds: 5,
    ounces: null,
  },
  outputs: {
    pounds: 5,
    ounces: 80,
    explanation: '5 lb × 16 = 80 oz',
  },
  prose: '5 pounds equals 80 ounces (5 lb × 16 = 80 oz).',
} as const;
