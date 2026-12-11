/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 MB to GB (decimal SI)',
  inputs: {
    value: '1000',
    fromUnit: 'MB' as const,
    toUnit: 'GB' as const,
    numberSystem: 'decimal' as const,
  },
  outputs: {
    result: '1',
  },
  prose:
    'In decimal SI mode, 1000 MB converts to 1 GB.',
} as const;
