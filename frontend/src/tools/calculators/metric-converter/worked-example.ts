/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 meter to centimeters',
  inputs: {
    value: 1,
    from: 'meter' as const,
    to: 'centimeter' as const,
  },
  outputs: {
    value: 100,
  },
  prose: '1 meter equals 100 centimeters.',
} as const;
