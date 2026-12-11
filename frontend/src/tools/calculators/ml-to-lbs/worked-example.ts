/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 mL of water to pounds',
  inputs: {
    source: 'volume' as const,
    substanceId: 'water',
    densityValue: 1000,
    densityUnit: 'kgPerM3' as const,
    volumeValue: 1000,
    volumeUnit: 'ml' as const,
    massValue: null,
    massUnit: 'lb' as const,
  },
  outputs: {
    substanceName: 'Water',
    densityKgPerM3: 1000,
    volumeMl: 1000,
    massKg: 1,
    massValue: 2.2046226218487757,
    massUnit: 'lb',
    explanation: '(1000 mL × 1000 kg/m³) ÷ 1,000,000 = 1 kg',
  },
  prose:
    '1000 mL of water at 1000 kg/m³ weighs 2.2046226218487757 lb (1 kg).',
} as const;
