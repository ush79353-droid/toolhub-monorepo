/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One astronomical unit in common units',
  inputs: {
    meters: 149597870700,
    units: ['au', 'm', 'km', 'ly', 'pc', 'mi'] as const,
  },
  outputs: {
    values: [
      1,
      149597870700,
      149597870.7,
      0.00001581250740982066,
      0.00000484813681109536,
      92955807.27302553,
    ],
    lightTravelSeconds: 499.00478383615643,
  },
  prose:
    'One astronomical unit is exactly 149597870700 m (about 149597870.7 km), with a vacuum light-travel time of 499.00478383615643 seconds.',
} as const;
