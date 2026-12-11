/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Circular arch base 8 m rise 2 m',
  inputs: {
    base: 8,
    rise: 2,
    lengthUnit: 'm' as const,
  },
  outputs: {
    radius: 5,
    centralAngleRad: 1.8545904360032246,
    centralAngleDeg: 106.26020470831196,
    arcLength: 9.272952180016123,
    formattedRadius: '5 m',
    formattedArcLength: '9.273 m',
  },
  prose:
    'A circular arch with base 8 m and rise 2 m has radius 5 m, central angle 106.26020470831196°, and arc length 9.273 m.',
} as const;
