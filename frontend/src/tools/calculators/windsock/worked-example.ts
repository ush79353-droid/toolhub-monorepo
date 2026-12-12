/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three extended segments',
  inputs: {
    segments: 3,
  },
  outputs: {
    windSpeedKnots: 9,
    windSpeedMph: 10.35701505,
    windSpeedKmh: 16.668,
    windSpeedMs: 4.62999996,
    estimatedSegments: 3,
    knotsDisplay: '9 kn',
    mphDisplay: '10.36 mph',
    kmhDisplay: '16.67 km/h',
  },
  prose:
    'Three extended segments on the five-segment model estimate about 9 kn (10.36 mph / 16.67 km/h).',
} as const;