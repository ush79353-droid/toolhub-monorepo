/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 kg of milk to milliliters',
  inputs: {
    source: 'mass' as const,
    substanceId: 'milk',
    densityValue: 1030,
    densityUnit: 'kgPerM3' as const,
    massKg: 1,
    volumeMl: null,
  },
  outputs: {
    source: 'mass',
    substanceId: 'milk',
    substanceName: 'Milk',
    densityKgPerM3: 1030,
    densityApproximate: true,
    densityValue: 1030,
    densityUnit: 'kgPerM3',
    massKg: 1,
    volumeMl: 970.8737864077669,
    explanation: '(1 kg ÷ 1030 kg/m³) × 1,000,000 = 970.873786407767 mL',
  },
  prose:
    '1 kg of milk at 1030 kg/m³ density equals 970.8737864077669 mL.',
} as const;
