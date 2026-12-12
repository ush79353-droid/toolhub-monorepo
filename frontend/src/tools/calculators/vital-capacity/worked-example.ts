/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female aged 30 at 167 cm',
  inputs: {
    sex: 'female' as const,
    ageYears: 30,
    height: 167,
    heightUnit: 'cm' as const,
    volumeUnit: 'L' as const,
  },
  outputs: {
    heightCm: 167,
    vcLiters: 3.13125,
    formattedVc: '3.131 L',
    statusHeadline: 'Predicted vital capacity',
  },
  prose:
    'For a 30-year-old woman 167 cm tall, predicted vital capacity is 3.131 L (3.13125 L in the engine).',
} as const;