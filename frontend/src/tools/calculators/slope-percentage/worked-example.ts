/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rise 5 m over run 20 m',
  inputs: {
    rise: 5,
    run: 20,
  },
  outputs: {
    slopePercent: 25,
    angleDeg: 14.036243467926,
    slopeRatio: '1 : 4.00',
    formattedPercent: '25.00',
    formattedAngle: '14.04',
  },
  prose:
    'A rise of 5 m over a run of 20 m is a 25.00% slope (14.04°, ratio 1 : 4.00).',
} as const;
