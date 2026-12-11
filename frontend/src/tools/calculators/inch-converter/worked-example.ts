/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 inch to millimeters',
  inputs: {
    value: 1,
    fromUnit: 'in' as const,
    toUnit: 'mm' as const,
  },
  outputs: {
    result: 25.4,
  },
  prose:
    'Converting 1 inch yields 25.4 millimeters.',
} as const;
