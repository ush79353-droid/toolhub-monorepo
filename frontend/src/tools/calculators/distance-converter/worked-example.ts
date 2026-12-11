/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 meter to centimeters',
  inputs: {
    value: 1,
    from: 'm' as const,
    to: 'cm' as const,
  },
  outputs: {
    result: 100,
  },
  prose: '1 meter equals 100 centimeters.',
} as const;
