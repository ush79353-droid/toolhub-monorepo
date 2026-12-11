/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One mile to meters',
  inputs: {
    value: 1,
    from: 'mi' as const,
    to: 'm' as const,
  },
  outputs: {
    meters: 1609.344,
  },
  prose:
    '1 mile equals 1609.344 meters.',
} as const;
