/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Continuity-equation mitral valve area',
  inputs: {
    method: 'continuity' as const,
    areaUnit: 'cm2' as const,
    diameterCm: 2,
    lvotVtiCm: 20,
    mitralVtiCm: 40,
  },
  outputs: {
    method: 'continuity' as const,
    mvaCm2: 1.5707963267948966,
    mvaDisplay: 1.5707963267948966,
    formattedMva: '1.571',
    lvotAreaCm2: 3.141592653589793,
    formattedLvotArea: '3.142',
  },
  prose:
    'With LVOT diameter 2 cm, LVOT VTI 20 cm, and mitral VTI 40 cm, continuity-equation MVA is 1.571 cm².',
} as const;
