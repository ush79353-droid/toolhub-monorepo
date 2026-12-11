/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 millimeters to centimeters',
  inputs: {
    value: 10,
    fromUnit: 'mm' as const,
    toUnit: 'cm' as const,
  },
  outputs: {
    result: 1,
  },
  prose: '10 mm equals 1 cm.',
} as const;
