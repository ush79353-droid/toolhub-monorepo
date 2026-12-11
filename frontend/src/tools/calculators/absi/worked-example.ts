/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female ABSI and NHANES z-score',
  inputs: {
    sex: 'female' as const,
    ageText: '30',
    heightText: '170',
    heightUnit: 'cm' as const,
    weightText: '65',
    weightUnit: 'kg' as const,
    waistText: '80',
    waistUnit: 'cm' as const,
  },
  outputs: {
    bmiKgM2: 22.49,
    absi: 0.07700551866729807,
    absiZScore: -0.0964730301595286,
    formattedAbsi: '0.07701',
    formattedZScore: '-0.096',
    referenceMean: 0.07743,
    referenceSd: 0.0044,
  },
  prose:
    'A 30-year-old female at 170 cm, 65 kg, and 80 cm waist has an ABSI of 0.07701 and a z-score of −0.096.',
} as const;
