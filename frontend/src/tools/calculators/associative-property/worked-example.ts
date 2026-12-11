/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Associative addition with 2, 3, and 4',
  inputs: {
    operation: 'addition' as const,
    a: 2,
    b: 3,
    c: 4,
    aRaw: '2',
    bRaw: '3',
    cRaw: '4',
  },
  outputs: {
    lhsInner: 5,
    lhs: 9,
    rhsInner: 7,
    rhs: 9,
    equal: true,
    formattedLhs: '9',
    formattedRhs: '9',
    primaryResult: 'Equal results: LHS = RHS = 9',
  },
  prose:
    'For addition with a=2, b=3, and c=4, both (2 + 3) + 4 and 2 + (3 + 4) equal 9, verifying the associative property.',
} as const;
