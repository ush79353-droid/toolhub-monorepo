/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 US gallon of fresh water to kilograms',
  inputs: {
    source: 'gallons' as const,
    category: 'liquids' as const,
    materialId: 'fresh-water-4c',
    densityValue: 1,
    densityUnit: 'kgPerL' as const,
    gallons: 1,
    gallonUnit: 'usGal' as const,
    kg: null,
    otherMass: null,
    otherMassUnit: 'metricTon' as const,
  },
  outputs: {
    source: 'gallons',
    materialId: 'fresh-water-4c',
    materialName: 'Water (fresh, 4 °C)',
    densityKgPerL: 1,
    densityApproximate: true,
    densityValue: 1,
    densityUnit: 'kgPerL',
    gallons: 1,
    gallonUnit: 'usGal',
    kg: 3.785411784,
    otherMass: 0.0037854117839999997,
    otherMassUnit: 'metricTon',
    explanation: '1 US gal × 3.785411784 L/gal × 1 kg/L = 3.785411784 kg',
  },
  prose:
    '1 US gallon of fresh water at 1 kg/L density equals 3.785411784 kg (about 0.003785411784 metric tons).',
} as const;
