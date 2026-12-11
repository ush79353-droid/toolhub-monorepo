/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Flat tote fabric cut 40×35 cm',
  inputs: {
    heightMm: 400,
    widthMm: 350,
    depthMm: 0,
    boxCorners: false,
    seamMm: 10,
    hemMm: 20,
    displayUnit: 'cm' as const,
    areaUnit: 'cm2' as const,
  },
  outputs: {
    fabricWidthMm: 370,
    fabricHeightMm: 840,
    fabricAreaMm2: 310800,
    constructionType: 'flat-tote' as const,
    fabricWidthDisplay: '37 cm',
    fabricHeightDisplay: '84 cm',
    fabricAreaDisplay: '3108 cm²',
  },
  prose:
    'A flat tote 40 cm high × 35 cm wide with 1 cm side seams and 2 cm hem needs a fabric cut of 37 cm × 84 cm (3108 cm²).',
} as const;
