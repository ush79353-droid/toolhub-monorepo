/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Product of two linear polynomials',
  inputs: {
    p: [2, 1] as const,
    q: [3, 1] as const,
  },
  outputs: {
    coeffs: [6, 5, 1] as const,
    formatted: 'x² + 5x + 6',
  },
  prose:
    '(2 + x)(3 + x) multiplies to x² + 5x + 6 (coefficients [6, 5, 1]).',
} as const;
