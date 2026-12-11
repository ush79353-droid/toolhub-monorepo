/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Complete the square for x² + 6x + 7 = 0',
  inputs: {
    a: 1,
    b: 6,
    c: 7,
    complexMode: false,
    precision: 3,
  },
  outputs: {
    discriminant: 8,
    kind: 'two-real',
    h: -3,
    k: -2,
    equation: 'x² + 6x + 7 = 0',
    completedSquare: '(x + 3)² = 2',
    root1Exact: 'x = -3 ± √2',
    root1Approx: '-1.586',
    root2Approx: '-4.414',
  },
  prose:
    'For x² + 6x + 7 = 0, completing the square gives (x + 3)² = 2, so the two real roots are x = -3 ± √2 (about −1.586 and −4.414).',
} as const;
