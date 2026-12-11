/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pounds to stone',
  inputs: {
    source: 'pounds' as const,
    pounds: 140,
    stones: null,
  },
  outputs: {
    source: 'pounds' as const,
    pounds: 140,
    stones: 10,
    wholeStones: 10,
    remainingPounds: 0,
    explanation: '140 lb ÷ 14 = 10 st',
  },
  prose:
    '140 pounds equals 10 stone (10 st 0 lb).',
} as const;
