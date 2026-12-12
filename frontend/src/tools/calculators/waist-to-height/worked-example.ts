/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '80 cm waist and 160 cm height',
  inputs: {
    waistText: '80',
    waistUnit: 'cm' as const,
    heightText: '160',
    heightUnit: 'cm' as const,
  },
  outputs: {
    waistCm: 80,
    heightCm: 160,
    ratio: 0.5,
    formattedRatio: '0.5',
  },
  prose:
    'A waist circumference of 80 cm and height of 160 cm give a waist-to-height ratio of 0.5.',
} as const;