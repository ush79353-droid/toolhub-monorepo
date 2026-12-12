/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2×2 unique solution x+y=10, x−y=2',
  inputs: {
    a1: 1,
    b1: 1,
    c1: 10,
    a2: 1,
    b2: -1,
    c2: 2,
    methodRequested: 'auto' as const,
    precision: 4,
  },
  outputs: {
    kind: 'unique' as const,
    values: [6, 4] as const,
    formattedValues: ['6', '4'] as const,
    primaryResult: 'x = 6, y = 4',
    methodUsed: 'substitution' as const,
  },
  prose:
    'For x + y = 10 and x − y = 2, the unique solution is x = 6, y = 4 (automatic method picks substitution).',
} as const;
