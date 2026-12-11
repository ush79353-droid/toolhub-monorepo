/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Compatible addition for 48 + 32',
  inputs: {
    operation: 'addition' as const,
    a: 48,
    b: 32,
  },
  outputs: {
    aPrime: 50,
    bPrime: 30,
    estimated: 80,
    exact: 80,
    primaryResult: '50 + 30 = 80',
  },
  prose:
    'Estimating 48 + 32 with compatible numbers 50 + 30 gives 80, which matches the exact result of 80.',
} as const;
