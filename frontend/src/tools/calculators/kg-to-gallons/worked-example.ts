/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 kg water to US liquid gallons',
  inputs: {
    source: 'mass' as const,
    category: 'liquids' as const,
    substanceId: 'water',
    gallonStandard: 'usLiquid' as const,
    densityValue: 1,
    densityUnit: 'kgPerL' as const,
    mass: 1,
    massUnit: 'kg' as const,
    volume: null,
    volumeUnit: 'usLiquidGal' as const,
  },
  outputs: {
    substanceName: 'Water',
    densityKgPerL: 1,
    massKg: 1,
    volumeL: 1,
    mass: 1,
    massUnit: 'kg',
    volume: 0.26417205235814845,
    volumeUnit: 'usLiquidGal',
  },
  prose:
    '1 kg of water at 1 kg/L equals 1 L, which is 0.26417205235814845 US liquid gallons.',
} as const;
