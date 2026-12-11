/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Volume of a 1 ft cube',
  inputs: {
    length: 1,
    width: 1,
    height: 1,
    lengthUnit: 'ft' as const,
    widthUnit: 'ft' as const,
    heightUnit: 'ft' as const,
  },
  outputs: {
    cubicFeet: 1,
    cubicMeters: 0.028316846592,
  },
  prose:
    'A box that is 1 ft × 1 ft × 1 ft has a volume of 1 cubic foot (0.028316846592 m³).',
} as const;
