/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2.5 million from 2,500,000',
  inputs: {
    numberRaw: '2500000',
  },
  outputs: {
    numberDisplay: '2500000',
    numberGrouped: '2,500,000',
    millionDisplay: '2.5',
    scientificNotation: '2.5 × 10⁶',
    scientificE: '2.5e6',
  },
  prose:
    'The number 2,500,000 equals 2.5 million (2.5 × 10⁶).',
} as const;
