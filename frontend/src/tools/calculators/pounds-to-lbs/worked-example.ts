/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12 pounds to lbs',
  inputs: {
    source: 'pounds' as const,
    pounds: 12,
    lbs: null,
  },
  outputs: {
    pounds: 12,
    lbs: 12,
    explanation: '12 pounds = 12 lb',
  },
  prose: '12 pounds equals 12 lbs (pound and lb are the same unit).',
} as const;
