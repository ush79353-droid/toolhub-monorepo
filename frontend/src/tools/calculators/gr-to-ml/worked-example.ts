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
    densityValue: 1,
    densityUnit: 'gPerMl' as const,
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
    'Converting 100 g of water at 1 g/mL density yields 100 mL (100 g ÷ 1 g/mL = 100 mL).',
} as const;
