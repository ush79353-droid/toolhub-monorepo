/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '180 cm sleeper, North America',
  inputs: {
    region: 'north-america' as const,
    heightUnit: 'cm' as const,
    sleeperHeightCm: 180,
    secondSleeperHeightCm: null,
    sleeperCount: 1 as const,
    extraLegroomCm: 15,
    widthPreference: 'standard' as const,
    customBed: null,
    room: null,
    compareBedId: null,
  },
  outputs: {
    minimumLengthCm: 195,
    recommendedId: 'na-twin-xl',
    recommendedName: 'Twin XL',
    recommendedWidthCm: 96.52,
    recommendedLengthCm: 203.2,
  },
  prose:
    'A 180 cm sleeper with 15 cm legroom needs at least 195 cm of mattress length; the North America recommendation is Twin XL (96.52 × 203.2 cm).',
} as const;
