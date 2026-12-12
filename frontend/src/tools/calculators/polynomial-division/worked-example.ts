/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Divide x²+5x+6 by x+2',
  inputs: {
    dividend: [6, 5, 1],
    divisor: [2, 1],
    method: 'long' as const,
  },
  outputs: {
    quotientFormatted: 'x + 3',
    remainderFormatted: '0',
    exact: true,
    expression: 'x² + 5x + 6 ÷ x + 2 = x + 3',
  },
  prose:
    'Dividing x² + 5x + 6 by x + 2 with polynomial long division gives quotient x + 3 and remainder 0.',
} as const;
