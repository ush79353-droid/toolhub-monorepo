/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BAI for 1.75 m height and 100 cm hips',
  inputs: {
    heightText: '1.75',
    heightUnit: 'm' as const,
    hipText: '100',
    hipUnit: 'cm' as const,
  },
  outputs: {
    heightMeters: 1.75,
    hipCm: 100,
    baiPercent: 25.195939772483115,
    formattedBai: '25.2',
  },
  prose:
    'With height 1.75 m and hip circumference 100 cm, Body Adiposity Index is 25.2%.',
} as const;
