/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'x + y = 10 and x − y = 2',
  inputs: {
    a1: 1,
    b1: 1,
    c1: 10,
    a2: 1,
    b2: -1,
    c2: 2,
  },
  outputs: {
    kind: 'unique',
    x: 6,
    y: 4,
    formattedX: '6',
    formattedY: '4',
    primaryResult: '(x, y) = (6, 4)',
  },
  prose:
    'For x + y = 10 and x − y = 2, elimination gives the unique solution (x, y) = (6, 4).',
} as const;
