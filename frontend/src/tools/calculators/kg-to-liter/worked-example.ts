/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 kg olive oil to liters',
  inputs: {
    source: 'mass' as const,
    substanceId: 'olive-oil',
    densityValue: 0.918,
    densityUnit: 'kgPerL' as const,
    massKg: 5,
    volumeL: null,
  },
  outputs: {
    source: 'mass' as const,
    substanceId: 'olive-oil',
    substanceName: 'Olive oil',
    densityKgPerL: 0.918,
    massKg: 5,
    volumeL: 5.446623093681917,
    explanation: '5 kg ÷ 0.918 kg/L = 5.446623093682 L',
  },
  prose:
    '5 kg of olive oil at 0.918 kg/L equals 5.446623093681917 L.',
} as const;
