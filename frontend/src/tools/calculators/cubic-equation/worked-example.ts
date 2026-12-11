/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cubic with three distinct real roots',
  inputs: {
    a: 1,
    b: -6,
    c: 11,
    d: -6,
    precision: 6,
  },
  outputs: {
    kind: 'three-distinct-real',
    equation: 'x³ − 6x² + 11x − 6 = 0',
    roots: [
      { re: 1, im: 0, formatted: '1.000000' },
      { re: 2, im: 0, formatted: '2.000000' },
      { re: 3, im: 0, formatted: '3.000000' },
    ],
  },
  prose:
    'The equation x³ − 6x² + 11x − 6 = 0 has three distinct real roots: 1, 2, and 3.',
} as const;
