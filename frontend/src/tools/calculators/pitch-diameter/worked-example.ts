/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'M10×1.5 external 6g pitch diameter',
  inputs: {
    mode: 'external' as const,
    pitchMm: 1.5,
    majorDiameterMm: 10,
    externalGrade: '6' as const,
    externalPosition: 'g' as const,
    internalGrade: '6' as const,
    internalPosition: 'H' as const,
  },
  outputs: {
    basicPitchDiameterMm: 9.025721,
    threadHeightMm: 1.299038,
    basicMinorDiameterMm: 8.376202,
    externalMaxMm: 8.994221,
    externalMinMm: 8.860968,
    externalDeviationMm: -0.0315,
    externalToleranceMm: 0.133254,
    interpretation:
      'Basic pitch diameter d₂ = 9.025721 mm. External 6g: max 8.994221 mm, min 8.860968 mm.',
  },
  prose:
    'For an M10×1.5 external 6g thread, basic pitch diameter is 9.025721 mm with max 8.994221 mm and min 8.860968 mm.',
} as const;
