/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'erf at x = 1',
  inputs: {
    mode: 'erf' as const,
    x: 1,
  },
  outputs: {
    output: 0.8427006897475899,
    formattedOutput: '0.8427006897',
  },
  prose:
    'For x = 1, the error function erf(1) is approximately 0.8427006897.',
} as const;
