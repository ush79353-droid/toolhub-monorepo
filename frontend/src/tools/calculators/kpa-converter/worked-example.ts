/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 100 kPa to bar',
  inputs: {
    value: 100,
    from: 'kPa' as const,
    to: 'bar' as const,
  },
  outputs: {
    bar: 1,
  },
  prose:
    '100 kPa converts to 1 bar.',
} as const;
