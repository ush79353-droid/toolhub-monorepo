/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourglass proportions in centimeters',
  inputs: {
    bustCm: 95,
    waistCm: 70,
    highHipCm: 88,
    hipCm: 96,
    coverage: '' as const,
    support: '' as const,
    style: '' as const,
    activity: '' as const,
  },
  outputs: {
    bodyShape: 'hourglass' as const,
    bodyShapeLabel: 'Hourglass',
    bustToHipRatio: 0.9895833333333334,
    waistToHipRatio: 0.7291666666666666,
    waistDefinitionCm: 25,
  },
  prose:
    'Measurements bust 95 cm, waist 70 cm, high hip 88 cm, and hip 96 cm classify as Hourglass (waist-to-hip ratio about 0.729).',
} as const;
