/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '(x + 2)(x + 3) FOIL expansion',
  inputs: {
    a: 1,
    b: 2,
    c: 1,
    d: 3,
  },
  outputs: {
    expanded: 'x² + 5x + 6',
    primaryResult: 'x² + 5x + 6',
    productDisplay: '(x + 2)(x + 3)',
    verified: true,
  },
  prose:
    'FOIL of (x + 2)(x + 3) expands to x² + 5x + 6.',
} as const;
