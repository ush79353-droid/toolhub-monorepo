/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '16 ounces to pounds',
  inputs: {
    source: 'oz' as const,
    oz: 16,
    lb: null,
    kg: null,
  },
  outputs: {
    source: 'oz' as const,
    oz: 16,
    lb: 1,
    kg: 0.45359237,
    explanation: '16 oz ÷ 16 = 1 lb',
  },
  prose:
    '16 ounces equals 1 pound (0.45359237 kg), since there are 16 ounces in a pound.',
} as const;
