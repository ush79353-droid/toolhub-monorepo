/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'x³ − 6x² + 11x − 6 sign changes',
  inputs: {
    coeffs: [-6, 11, -6, 1] as const,
  },
  outputs: {
    degree: 3,
    formattedP: 'x³ − 6x² + 11x − 6',
    formattedNegP: '−x³ − 6x² − 11x − 6',
    positiveSignChanges: 3,
    negativeSignChanges: 0,
    possiblePositive: [3, 1] as const,
    possibleNegative: [0] as const,
    zeroMultiplicity: 0,
    maxReal: 3,
    minNonReal: 0,
    explanation:
      'P(x) may have 3 or 1 positive and 0 negative real roots. Minimum non-real roots: 0.',
  },
  prose:
    'For P(x) = x³ − 6x² + 11x − 6, Descartes’ rule finds 3 positive sign changes (possible 3 or 1 positive roots) and 0 negative sign changes, so at least 0 non-real roots among degree 3.',
} as const;
