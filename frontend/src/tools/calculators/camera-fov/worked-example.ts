/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Full-frame 50 mm lens at 5 m',
  inputs: {
    mode: 'fov' as const,
    sensorWidthMm: 36,
    sensorHeightMm: 24,
    focalLengthMm: 50,
    distanceMm: 5000,
    coverageMm: null,
    coverageAxis: 'horizontal' as const,
    displayDistanceUnit: 'm' as const,
    displayCoverageUnit: 'm' as const,
    displayFocalUnit: 'mm' as const,
  },
  outputs: {
    sensorDiagonalMm: 43.2666153056,
    aovHDeg: 39.597752709,
    aovVDeg: 26.9914665616,
    aovDDeg: 46.793003344,
    fovHMm: 3600,
    fovVMm: 2400,
    fovDMm: 4326.66153056,
    cropFactor: 0.999999999999,
    summaryText:
      'Sensor 36×24 mm · f 50 mm · AOV 39.6° / 27° / 46.8° · FOV 3.6 m × 2.4 m',
  },
  prose:
    'At 5 m, a 50 mm lens on a full-frame 36×24 mm sensor captures about 3.6 m horizontally and 2.4 m vertically (AOV ≈39.6° × 27°).',
} as const;
