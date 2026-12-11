/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 150 gaj to square yards',
  inputs: {
    source: 'gaj' as const,
    gaj: 150,
    squareYards: null,
  },
  outputs: {
    source: 'gaj',
    gaj: 150,
    squareYards: 150,
    squareFeet: 1350,
    explanation: '150 gaj × 1 = 150 yd²',
  },
  prose:
    '150 gaj equals 150 yd² (1,350 ft²), since one land gaj is defined as one square yard.',
} as const;
