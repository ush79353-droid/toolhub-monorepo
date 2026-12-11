/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 g of salt to US teaspoons',
  inputs: {
    source: 'mass' as const,
    substanceId: 'salt',
    densityValue: 1217,
    densityUnit: 'kgPerM3' as const,
    mass: 10,
    massUnit: 'g' as const,
    volume: null,
    volumeUnit: 'usTsp' as const,
  },
  outputs: {
    densityGPerMl: 1.217,
    massG: 10,
    volume: 1.6670841101976825,
    volumeMl: 8.216926869350862,
    explanation: '10 g ÷ 1.217 g/mL = 8.216926869351 mL → 1.667084110198 US tsp',
  },
  prose:
    '10 grams of salt at 1.217 g/mL equals about 1.6670841101976825 US teaspoons (8.216926869350862 mL).',
} as const;
