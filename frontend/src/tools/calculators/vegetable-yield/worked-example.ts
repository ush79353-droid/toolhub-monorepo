/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Artichoke bed 10 ft of row, 1 row',
  inputs: {
    cropId: 'artichoke' as const,
    lengthOfRowsM: '3.048',
    numberOfRows: '1',
    seedDistanceCm: '91.44',
  },
  outputs: {
    expectedYieldKg: 5,
    requiredLengthM: 5.7912,
    requiredWidthM: 1.8288,
    requiredAreaM2: 10.5909,
  },
  prose:
    'One artichoke row 10 ft long (3.048 m) with 36 in (91.44 cm) spacing yields about 5 kg and needs a bed roughly 5.79 m × 1.83 m (10.59 m²).',
} as const;