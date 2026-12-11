/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50 kg to pounds',
  inputs: {
    source: 'kg' as const,
    kg: 50,
    lbs: null,
  },
  outputs: {
    source: 'kg' as const,
    kg: 50,
    lbs: 110.23113109243879,
    explanation: '50 kg ÷ 0.45359237 = 110.231131092439 lb',
  },
  prose:
    '50 kg converts to 110.23113109243879 lb using lb = kg ÷ 0.45359237.',
} as const;
