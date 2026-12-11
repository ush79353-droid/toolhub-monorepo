/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'x < 3 on a number line',
  inputs: {
    kind: 'lt' as const,
    coeff: 1,
    bound: 3,
  },
  outputs: {
    inequalityDisplay: 'x < 3',
    simplifiedDisplay: 'x < 3',
    intervalNotation: '(−∞,3)',
    setBuilder: '{ x ∈ ℝ | x < 3 }',
    primaryResult: '(−∞,3)',
    empty: false,
    allReals: false,
    explanation: 'Solution set: (−∞,3).',
    viewMin: -2,
    viewMax: 7,
  },
  prose:
    'The inequality x < 3 has solution set (−∞,3) in interval notation.',
} as const;
