/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'x² − 5x + 6 = 0',
  inputs: {
    format: 'standard' as const,
    a: 1,
    b: -5,
    c: 6,
    approximate: false,
    precision: 4,
  },
  outputs: {
    nature: 'two-distinct-real' as const,
    root1Exact: '3',
    root2Exact: '2',
    discriminant: 1,
    primaryResult: 'x₁ = 3, x₂ = 2',
    equation: 'x² − 5x + 6 = 0',
  },
  prose:
    'For x² − 5x + 6 = 0, the roots are x₁ = 3 and x₂ = 2 (discriminant 1).',
} as const;
