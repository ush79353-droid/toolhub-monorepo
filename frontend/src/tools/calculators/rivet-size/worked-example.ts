/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Button rivet for 1.5 mm thickest plate',
  inputs: {
    thickestMm: 1.5,
    otherPlatesMm: 0,
    head: 'button' as const,
    application: 'general' as const,
  },
  outputs: {
    minDiameterMm: 4.5,
    selectedLabel: '3/16"',
    selectedDiameterMm: 4.7625,
    holeMinMm: 4.7625,
    holeMaxMm: 4.9149,
    allowanceMm: 7.14375,
    clampingThicknessMm: 1.5,
    shankLengthMm: 8.64375,
    multiplierC: 1.5,
  },
  prose:
    'For a 1.5 mm thickest plate with a general button head, D_min is 4.5 mm so a 3/16" rivet (4.7625 mm) needs an 8.64375 mm shank.',
} as const;
