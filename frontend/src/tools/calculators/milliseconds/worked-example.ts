/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One millisecond in seconds',
  inputs: {
    value: 1,
    fromUnit: 'milliseconds' as const,
    toUnit: 'seconds' as const,
  },
  outputs: {
    result: 0.001,
  },
  prose: '1 millisecond equals 0.001 seconds.',
} as const;
