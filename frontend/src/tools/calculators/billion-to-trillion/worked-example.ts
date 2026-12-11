/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One billion to trillion',
  inputs: {
    billion: '1',
  },
  outputs: {
    billionDisplay: '1',
    trillionDisplay: '0.001',
    absoluteGrouped: '1,000,000,000',
    scientificNotation: '1 × 10⁹',
    scientificE: '1e9',
  },
  prose:
    '1 billion equals 0.001 trillion (absolute 1,000,000,000, or 1 × 10⁹).',
} as const;
