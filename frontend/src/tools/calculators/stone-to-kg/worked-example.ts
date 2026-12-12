/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 15 stone to kilograms',
  inputs: {
    source: 'st' as const,
    st: 15,
    kg: null,
  },
  outputs: {
    source: 'st' as const,
    st: 15,
    kg: 95.25439770000001,
    explanation: '15 st × 6.35029318 = 95.2543977 kg',
  },
  prose:
    '15 stone converts to 95.2543977 kg using 6.35029318 kg per stone.',
} as const;
