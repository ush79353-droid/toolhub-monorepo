/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'x² − 5x + 6 > 0',
  inputs: {
    a: 1,
    b: -5,
    c: 6,
    op: 'gt' as const,
  },
  outputs: {
    quadraticDisplay: 'x² − 5x + 6',
    inequalityDisplay: 'x² − 5x + 6 > 0',
    discriminant: 1,
    rootNature: 'two-distinct',
    roots: [2, 3],
    rootLabels: ['2', '3'],
    vertexX: 2.5,
    vertexY: -0.25,
    opensUp: true,
    intervalNotation: '(−∞,2) ∪ (3,∞)',
    empty: false,
    allReals: false,
    primaryResult: '(−∞,2) ∪ (3,∞)',
    explanation: 'Solution set: (−∞,2) ∪ (3,∞).',
  },
  prose:
    'For x² − 5x + 6 > 0, the solution set is (−∞,2) ∪ (3,∞).',
} as const;
