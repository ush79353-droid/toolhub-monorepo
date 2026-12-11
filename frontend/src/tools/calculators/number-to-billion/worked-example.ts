/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2.5 billion from 2,500,000,000',
  inputs: {
    numberRaw: '2500000000',
  },
  outputs: {
    numberDisplay: '2500000000',
    numberGrouped: '2,500,000,000',
    billionDisplay: '2.5',
    scientificNotation: '2.5 × 10⁹',
    scientificE: '2.5e9',
  },
  prose:
    'The number 2,500,000,000 equals 2.5 billion (2.5 × 10⁹).',
} as const;
