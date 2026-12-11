/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One US gallon of fresh water to US tons',
  inputs: {
    source: 'volume' as const,
    category: 'liquids' as const,
    materialId: 'fresh-water-4c',
    densityValue: 1000,
    densityUnit: 'kgPerM3' as const,
    volume: 1,
    volumeUnit: 'usGal' as const,
    mass: null,
    massUnit: 'usTon' as const,
  },
  outputs: {
    densityKgPerM3: 1000,
    volume: 1,
    volumeM3: 0.003785411784,
    mass: 0.004172702226009666,
    massKg: 3.7854117840000003,
    explanation: '0.003785411784 m³ × 1000 kg/m³ = 3.785411784 kg',
  },
  prose:
    '1 US gallon of fresh water at 1000 kg/m³ equals 0.004172702226009666 US tons (3.7854117840000003 kg).',
} as const;
