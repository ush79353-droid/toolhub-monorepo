/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female 1.7 m height · 16 cm wrist',
  inputs: {
    sex: 'female' as const,
    heightText: '1.7',
    heightUnit: 'm' as const,
    wristText: '16',
    wristUnit: 'cm' as const,
  },
  outputs: {
    index: 10.63,
    category: 'medium' as const,
    formattedIndex: '10.63',
  },
  prose:
    'A female 1.7 m tall with a 16 cm wrist has body frame index 10.63, classified as medium frame.',
} as const;
