/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 g of water to US fluid ounces',
  inputs: {
    source: 'mass' as const,
    substanceId: 'water',
    densityValue: 1,
    densityUnit: 'gPerMl' as const,
    mass: 100,
    massUnit: 'g' as const,
    volume: null,
    volumeUnit: 'usFlOz' as const,
  },
  outputs: {
    substanceName: 'Water',
    densityGPerMl: 1,
    mass: 100,
    massG: 100,
    volume: 3.3814022701843,
    volumeMl: 100,
    explanation: '100 g ÷ 1 g/mL = 100 mL → 3.381402270184 US fl oz',
  },
  prose:
    '100 g of water at 1 g/mL equals 3.3814022701843 US fluid ounces (100 mL).',
} as const;
