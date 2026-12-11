/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 g of water to milliliters',
  inputs: {
    source: 'mass' as const,
    substanceId: 'water',
    densityValue: 1000,
    densityUnit: 'kgPerM3' as const,
    mass: 100,
    massUnit: 'g' as const,
    volume: null,
    volumeUnit: 'mL' as const,
  },
  outputs: {
    substanceName: 'Water',
    densityGPerMl: 1,
    mass: 100,
    massG: 100,
    volume: 100,
    volumeMl: 100,
    explanation: '100 g ÷ 1 g/mL = 100 mL',
  },
  prose:
    '100 g of water at 1000 kg/m³ (1 g/mL) equals 100 mL.',
} as const;
