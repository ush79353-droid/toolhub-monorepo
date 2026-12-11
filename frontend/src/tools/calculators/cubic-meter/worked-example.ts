/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 m × 1 m × 1 m box volume',
  inputs: {
    source: 'dimensions' as const,
    length: 1,
    width: 1,
    height: 1,
    lengthUnit: 'm' as const,
    widthUnit: 'm' as const,
    heightUnit: 'm' as const,
    volume: null,
    volumeUnit: 'ft3' as const,
  },
  outputs: {
    cubicMeters: 1,
    cubicFeet: 35.31466672148859,
  },
  prose:
    'A box measuring 1 m × 1 m × 1 m has a volume of 1 m³ (about 35.31466672148859 ft³).',
} as const;
