/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 minute to seconds',
  inputs: {
    value: 1,
    fromUnit: 'minutes' as const,
    toUnit: 'seconds' as const,
  },
  outputs: {
    result: 60,
  },
  prose:
    'Converting 1 minute to seconds yields 60 seconds.',
} as const;
