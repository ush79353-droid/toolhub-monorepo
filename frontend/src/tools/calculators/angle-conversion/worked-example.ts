/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 90 degrees to radians',
  inputs: {
    degrees: 90,
  },
  outputs: {
    radians: 1.5707963267948966,
    display: '1.570796326795',
  },
  prose:
    '90 degrees convert to 1.570796326795 radians (π/2).',
} as const;
