/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Slab 5 m × 2.5 m × 5 cm',
  inputs: {
    length: '5',
    lengthUnit: 'm' as const,
    width: '2.5',
    widthUnit: 'm' as const,
    height: '5',
    heightUnit: 'cm' as const,
    quantity: '1',
  },
  outputs: {
    volumeOneM3: 0.625,
    quantity: 1,
    volumeM3: 0.625,
    volumeFt3: 22.071666700930365,
    volumeYd3: 0.8174691370714952,
    volumeL: 625,
    primaryValue: '0.625 m³',
  },
  prose:
    'A slab 5 m long, 2.5 m wide, and 5 cm thick needs 0.625 m³ of concrete (about 0.8175 yd³).',
} as const;
