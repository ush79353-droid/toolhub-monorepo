/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '14-count Aida, 100×80 chart with 8 cm allowance',
  inputs: {
    patternWidth: 100,
    patternHeight: 80,
    fabricCount: 14,
    stitchOver: 1,
    extraFabricCm: 8,
  },
  outputs: {
    effectiveStitchesPerInch: 14,
    finishedWidthCm: 18.142857142857142,
    finishedHeightCm: 14.514285714285714,
    fabricWidthCm: 34.14285714285714,
    fabricHeightCm: 30.514285714285712,
    totalPatternPositions: 8000,
  },
  prose:
    'A 100×80 stitch chart on 14-count Aida over 1 finishes about 18.14×14.51 cm; with 8 cm allowance per side you need about 34.14×30.51 cm of fabric (8,000 pattern positions).',
} as const;
