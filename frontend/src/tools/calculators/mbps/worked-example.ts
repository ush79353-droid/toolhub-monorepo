/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 Mbit/s to MB/s',
  inputs: {
    value: 8,
    fromUnit: 'Mbit/s' as const,
    toUnit: 'MB/s' as const,
  },
  outputs: {
    result: 1,
  },
  prose:
    'A data rate of 8 Mbit/s converts to 1 MB/s.',
} as const;
