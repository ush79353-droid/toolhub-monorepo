/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '80 cm waist and 100 cm hip',
  inputs: {
    waistText: '80',
    waistUnit: 'cm' as const,
    hipText: '100',
    hipUnit: 'cm' as const,
  },
  outputs: {
    waistCm: 80,
    hipCm: 100,
    ratio: 0.8,
    formattedRatio: '0.8',
  },
  prose:
    'A waist circumference of 80 cm and hip circumference of 100 cm give a waist-to-hip ratio of 0.8.',
} as const;