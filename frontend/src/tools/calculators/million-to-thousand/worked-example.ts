/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One million in thousands',
  inputs: {
    millions: '1',
  },
  outputs: {
    millionsDisplay: '1',
    thousandsDisplay: '1000',
    decimalDisplay: '1000000',
    decimalGrouped: '1,000,000',
    scientificNotation: '1 × 10⁶',
    scientificE: '1e6',
  },
  prose:
    '1 million equals 1000 thousands (1,000,000, or 1 × 10⁶ in scientific notation).',
} as const;
