/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Harmonic number H5',
  inputs: {
    calcMode: 'harmonic-number',
    seriesFamily: 'standard',
    n: 5,
    precision: 10,
  },
  outputs: {
    sum: 2.283333333333333,
    sumLabel: '2.2833333333',
    start: 1,
    end: 5,
    firstTerm: 1,
    lastTerm: 0.2,
  },
  prose:
    'The 5th harmonic number H₅ = 1 + 1/2 + 1/3 + 1/4 + 1/5 equals 2.2833333333.',
} as const;
