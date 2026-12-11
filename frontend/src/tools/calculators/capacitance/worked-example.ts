/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 farad to millifarads',
  inputs: {
    value: '1',
    fromUnit: 'F' as const,
    toUnit: 'mF' as const,
  },
  outputs: {
    display: '1000',
  },
  prose:
    '1 F equals 1000 mF.',
} as const;
