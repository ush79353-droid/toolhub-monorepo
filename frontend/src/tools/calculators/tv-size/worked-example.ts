/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '55-inch 1080p TV at a 30° viewing angle',
  inputs: {
    resolution: '1080p',
    screenSize: '55',
    screenUnit: 'in',
    showWidthAngle: true,
    aspectPreset: '16:9',
    viewingAngleDeg: '30',
    distanceUnit: 'm',
  },
  outputs: {
    diagonalIn: 55,
    widthM: 1.21759102536,
    heightM: 0.684894951767,
    optimalDistanceM: 2.27205578474,
    minimalDistanceM: 2.18008832607,
    ppi: 40.0528576379,
    summaryText: 'W 121.8 cm · Dopt 2.27 m · PPI 40.1',
  },
  prose:
    'A 55-inch 1080p screen at 16:9 is about 121.8 cm wide; optimal viewing is roughly 2.27 m and PPI is about 40.1.',
} as const;