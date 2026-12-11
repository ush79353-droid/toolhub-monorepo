/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Binary Hamming distance of two 7-bit strings',
  inputs: {
    message1: '1011101',
    message2: '1001001',
  },
  outputs: {
    distance: 2,
    positions: [3, 5] as const,
  },
  prose:
    'The Hamming distance between 1011101 and 1001001 is 2 (positions 3 and 5).',
} as const;
