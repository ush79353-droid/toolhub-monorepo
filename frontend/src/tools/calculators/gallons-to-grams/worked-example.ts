/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One US gallon of water to grams',
  inputs: {
    source: 'volume' as const,
    substanceId: 'water',
    densityValue: 1000,
    densityUnit: 'kgPerM3' as const,
    gallons: 1,
    grams: null,
  },
  outputs: {
    densityKgPerM3: 1000,
    gallons: 1,
    grams: 3785.4117840000004,
    explanation:
      '1 US gal × 3.785411784 L/gal × 1000 kg/m³ = 3785.411784 g',
  },
  prose:
    '1 US gallon of water at 1000 kg/m³ equals 3785.4117840000004 grams.',
} as const;
