/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50 mm lens at f/8 with 0.03 mm CoC',
  inputs: {
    focalLengthMm: 50,
    aperture: 8,
    cocMm: 0.03,
  },
  outputs: {
    hyperfocalDistanceMm: 10466.6666667,
    hyperfocalDistanceM: 10.4666666667,
  },
  prose:
    'A 50 mm lens at f/8 with a 0.03 mm circle of confusion has a hyperfocal distance of 10466.6666667 mm (about 10.4666666667 m).',
} as const;
