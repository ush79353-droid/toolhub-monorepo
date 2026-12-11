/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male Navy circumference body fat',
  inputs: {
    age: '25',
    sex: 'male' as const,
    height: '180',
    heightUnit: 'cm' as const,
    neck: '38',
    neckUnit: 'cm' as const,
    waist: '85',
    waistUnit: 'cm' as const,
    hip: '',
    hipUnit: 'cm' as const,
  },
  outputs: {
    bodyFatPercent: 16.106606138198572,
    formattedBodyFatPercent: '16.1',
  },
  prose:
    'A male aged 25 with height 180 cm, neck 38 cm, and waist 85 cm has an estimated Navy body fat of 16.1%.',
} as const;
