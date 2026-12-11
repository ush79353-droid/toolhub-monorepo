/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 nanometers to micrometers',
  inputs: {
    value: 100,
    from: 'nm' as const,
    to: 'um' as const,
  },
  outputs: {
    result: 0.1,
  },
  prose:
    '100 nanometers equals 0.1 micrometers.',
} as const;
