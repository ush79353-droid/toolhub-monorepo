/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '168 pounds to stone',
  inputs: {
    source: 'pounds' as const,
    pounds: 168,
    stone: null,
  },
  outputs: {
    pounds: 168,
    stone: 12,
    wholeStones: 12,
    remainingPounds: 0,
    explanation: '168 lb ÷ 14 = 12 st',
  },
  prose: '168 pounds equals 12 stone (168 lb ÷ 14 = 12 st).',
} as const;
