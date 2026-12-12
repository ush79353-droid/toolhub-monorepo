/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Round face, 135 mm face / 140 mm temple-to-temple',
  inputs: {
    mode: 'face' as const,
    faceWidthMm: 135,
    faceLengthMm: null,
    templeToTempleMm: 140,
    lensWidthMm: 52,
    bridgeWidthMm: 18,
    templeLengthMm: 140,
    lensHeightMm: null,
    actualFrameWidthMm: null,
    additionalFrameWidthMm: 0,
    faceShape: 'round' as const,
  },
  outputs: {
    nominalLensBridgeMm: 122,
    recommendedSize: 'L',
    recommendedRangeMm: { min: 140, max: 148 },
    lensWidthSuggestion: '55–57 mm',
    bridgeSuggestion: '18–20 mm',
    templeSuggestion: '145–150 mm',
    frameStyles: [
      'Rectangular frames',
      'Angular / square frames',
      'Geometric styles',
    ] as const,
  },
  prose:
    'With a 135 mm face width and 140 mm temple-to-temple measurement, the chart recommends size L (frame ≈ 140–148 mm) with rectangular or angular styles for a round face.',
} as const;
