/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 km² to acres',
  inputs: {
    source: 'squareKilometers' as const,
    squareKilometers: 5,
    acres: null,
  },
  outputs: {
    source: 'squareKilometers',
    squareKilometers: 5,
    acres: 1235.5269073358268,
    squareMeters: 5000000,
    otherUnits: [
      { unit: 'm²', label: 'Square meters (m²)', value: 5000000 },
      { unit: 'ft²', label: 'Square feet (ft²)', value: 53819552.083548605 },
      { unit: 'yd²', label: 'Square yards (yd²)', value: 5979950.231505401 },
      { unit: 'ha', label: 'Hectares (ha)', value: 500 },
      { unit: 'a', label: 'Ares (a)', value: 50000 },
      { unit: 'mi²', label: 'Square miles (mi²)', value: 1.9305107927122291 },
    ],
  },
  prose:
    '5 square kilometers equal 1235.5269073358268 acres (5,000,000 m²).',
} as const;
