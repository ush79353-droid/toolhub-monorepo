/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add two quadratic polynomials',
  inputs: {
    operation: 'add' as const,
    coeffsP: [4, 3, 2],
    coeffsQ: [2, 5, 1],
  },
  outputs: {
    coeffs: [6, 8, 3],
    degree: 2,
    formatted: '3x² + 8x + 6',
    expression: 'P(x) + Q(x) = 3x² + 8x + 6',
  },
  prose:
    'Adding P(x) = 2x² + 3x + 4 and Q(x) = x² + 5x + 2 gives 3x² + 8x + 6.',
} as const;
