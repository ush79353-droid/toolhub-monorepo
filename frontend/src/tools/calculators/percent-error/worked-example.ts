/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Percent error true 343 vs observed 329',
  inputs: {
    trueValue: 343,
    observedValue: 329,
    precision: 2 as const,
  },
  outputs: {
    percentError: 4.081632653061225,
    absoluteError: 14,
    relativeError: 0.04081632653061224,
    formattedPrimary: '4.08',
  },
  prose:
    'With true value 343 and observed value 329, absolute error is 14 and percent error is 4.08%.',
} as const;
