/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'π radians to degrees',
  inputs: {
    source: 'radians' as const,
    value: 3.141592653589793,
  },
  outputs: {
    degrees: 180,
    radians: 3.141592653589793,
    piLabel: 'π',
    extras: {
      gradians: 200,
      turns: 0.5,
      arcminutes: 10800,
      arcseconds: 648000,
      milliradians: 3141.592653589793,
    },
  },
  prose:
    'π radians (3.141592653589793) equals 180 degrees, also written as π.',
} as const;
