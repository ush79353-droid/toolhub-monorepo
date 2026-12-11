/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Parity bits for 4 data bits',
  inputs: {
    dataBitCount: 4,
  },
  outputs: {
    parityBitCount: 3,
  },
  prose:
    'For 4 data bits, Hamming code needs 3 parity bits (7 bits total).',
} as const;
