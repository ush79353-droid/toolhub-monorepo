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
    precision: 4,
  },
  outputs: {
    kind: 'unique' as const,
    x: 6,
    y: 4,
    formattedX: '6',
    formattedY: '4',
    primaryResult: 'x = 6, y = 4',
    eq1: 'x + y = 10',
    eq2: 'x − y = 2',
    explanation: 'Unique solution of x + y = 10 and x − y = 2: (6, 4).',
  },
  prose:
    'Solving x + y = 10 and x − y = 2 by substitution gives the unique solution x = 6, y = 4.',
} as const;
