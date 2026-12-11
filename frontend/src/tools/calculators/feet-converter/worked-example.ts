/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 foot to inches',
  inputs: {
    value: 1,
    fromUnit: 'ft' as const,
    toUnit: 'in' as const,
  },
  outputs: {
    result: 12.000000000000002,
  },
  prose:
    'Converting 1 foot to inches yields 12.000000000000002 inches.',
} as const;
