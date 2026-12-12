/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male, 180 cm height, 90 cm waist',
  inputs: {
    sex: 'male',
    heightText: '180',
    heightUnit: 'cm',
    waistText: '90',
    waistUnit: 'cm',
  },
  outputs: {
    heightCm: 180,
    waistCm: 90,
    rfmPercent: 24,
    formattedRfm: '24',
  },
  prose:
    'For a male 180 cm tall with a 90 cm waist, relative fat mass is 24%.',
} as const;
