/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Full circle skirt, 75 cm waist, 70 cm length',
  inputs: {
    skirtType: 'full' as const,
    waistCm: 75,
    skirtLengthCm: 70,
    waistSeamAllowanceCm: 0,
    hemAllowanceCm: 0,
    fabricWidthCm: null,
  },
  outputs: {
    circleFraction: 1,
    waistRadiusCm: 11.93662073189215,
    outerRadiusCm: 81.93662073189215,
    radialCuttingDimensionCm: 81.93662073189215,
    hemCircumferenceCm: 514.822971502571,
    finishedOuterRadiusCm: 81.93662073189215,
  },
  prose:
    'A full circle skirt with a 75 cm waist and 70 cm length needs a waist radius of about 11.94 cm, an outer radius of about 81.94 cm, and a hem circumference of about 514.82 cm.',
} as const;
