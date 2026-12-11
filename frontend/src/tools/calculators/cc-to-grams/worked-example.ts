/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 cc of water to grams',
  inputs: {
    source: 'volume' as const,
    substanceId: 'water',
    densityValue: 1,
    densityUnit: 'gPerCm3' as const,
    volumeCc: 100,
    massG: null,
    volumeUnit: 'cc' as const,
    massUnit: 'g' as const,
  },
  outputs: {
    source: 'volume' as const,
    substanceId: 'water',
    substanceName: 'Water',
    densityGPerCm3: 1,
    densityApproximate: true,
    volumeCc: 100,
    massG: 100,
    explanation: '100 cc × 1 g/cm³ = 100 g',
  },
  prose:
    '100 cc of water at 1 g/cm³ density has a mass of 100 g (100 cc × 1 g/cm³ = 100 g).',
} as const;
