/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '500 ppm across concentration units',
  inputs: {
    value: 500,
    unit: 'ppm' as const,
  },
  outputs: {
    number: 0.0005,
    percent: 0.05,
    permille: 0.5,
    ppm: 500,
    ppb: 500000,
    ppt: 500000000,
  },
  prose:
    '500 ppm equals 0.0005 as a ratio, 0.05%, 0.5‰, 500,000 ppb, and 500,000,000 ppt.',
} as const;
