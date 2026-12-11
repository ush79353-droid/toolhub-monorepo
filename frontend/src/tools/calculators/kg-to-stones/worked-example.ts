/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '70 kilograms to stones',
  inputs: {
    source: 'kg' as const,
    kg: 70,
    st: null,
  },
  outputs: {
    source: 'kg',
    kg: 70,
    st: 11.023113109243878,
    explanation: '70 kg ÷ 6.35029318 = 11.023113109244 st',
  },
  prose:
    '70 kg equals 11.023113109243878 stones.',
} as const;
