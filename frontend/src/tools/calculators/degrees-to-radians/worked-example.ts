/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Degrees to radians',
  inputs: {
    source: 'degrees' as const,
    value: 90,
  },
  outputs: {
    source: 'degrees' as const,
    degrees: 90,
    radians: 1.5707963267948966,
    piLabel: 'π/2',
  },
  prose: '90 degrees equals 1.5707963267948966 radians (π/2).',
} as const;
