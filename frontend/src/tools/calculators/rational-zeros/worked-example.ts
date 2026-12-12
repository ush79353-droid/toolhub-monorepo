/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'x³ − 6x² + 11x − 6 rational zeros',
  inputs: {
    coeffsAsc: [-6, 11, -6, 1],
    showSynthetic: true,
  },
  outputs: {
    formattedP: 'x³ − 6x² + 11x − 6',
    actualRoots: ['1', '2', '3'],
    actualValues: [1, 2, 3],
    factoredForm: '(x − 1)(x − 2)(x − 3)',
    primaryResult: 'Rational zeros: 1, 2, 3',
  },
  prose:
    'For P(x) = x³ − 6x² + 11x − 6, the rational zeros are 1, 2, and 3, and the factored form is (x − 1)(x − 2)(x − 3).',
} as const;
