/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GSD at 100 m altitude with 10 mm lens',
  inputs: {
    altitudeM: 100,
    sensorM: 0.013,
    focalM: 0.01,
    imageWidthPx: 5000,
  },
  outputs: {
    gsdMPerPx: 0.026,
    gsdCmPerPx: 2.6,
    gsdMmPerPx: 26,
    coverageWidthM: 130,
    displayGsdCm: '2.6 cm/pixel',
    displayGsdM: '0.026 m/pixel',
    displayGsdMm: '26 mm/pixel',
    displayCoverage: '130 m',
  },
  prose:
    'At 100 m altitude with a 13 mm sensor, 10 mm focal length, and 5000 px image width, GSD is 2.6 cm/pixel (0.026 m/pixel) and ground coverage width is 130 m.',
} as const;
