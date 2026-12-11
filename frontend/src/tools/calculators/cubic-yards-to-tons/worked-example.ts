/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 yd³ of water to metric tonnes',
  inputs: {
    source: 'volume' as const,
    category: 'food' as const,
    materialId: 'water',
    densityValue: 1000,
    densityUnit: 'kgPerM3' as const,
    volume: 1,
    volumeUnit: 'yd3' as const,
    mass: null,
    massUnit: 't' as const,
  },
  outputs: {
    volumeCubicMeters: 0.764554857984,
    massKg: 764.554857984,
    volume: 1,
    mass: 0.764554857984,
  },
  prose:
    'At 1000 kg/m³, 1 yd³ of water is 0.764554857984 m³ and weighs 0.764554857984 metric tonnes (764.554857984 kg).',
} as const;
