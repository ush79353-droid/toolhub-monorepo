/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Factor x² + 7x + 12',
  inputs: {
    a: 1,
    b: 7,
    c: 12,
    method: 'auto' as const,
  },
  outputs: {
    polynomial: 'x² + 7x + 12',
    factored: '(x + 3)(x + 4)',
    methodUsed: 'inspection',
    primaryResult: '(x + 3)(x + 4)',
    verified: true,
  },
  prose:
    'The trinomial x² + 7x + 12 factors as (x + 3)(x + 4).',
} as const;
