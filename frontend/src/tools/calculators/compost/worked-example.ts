/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Garden bed compost volume (10×5 ft, high depth)',
  inputs: {
    lengthM: 3.048,
    widthM: 1.524,
    surfaceType: 'garden_high' as const,
  },
  outputs: {
    areaM2: 4.645152,
    depthCm: 5.08,
    volumeM3: 0.23597372,
    volumeCuFt: 8.333333,
    bags1CuFt: 8.3333,
    weightKg: 151.1975,
    weightLb: 333.3333,
    interpretation:
      'Area 4.645 m² × 5.08 cm → ≈ 0.236 m³ (≈ 8.33 cu ft; ≈ 8.3 × 1 cu ft bags).',
  },
  prose:
    'A 10×5 ft garden bed (≈4.645 m²) at the high garden depth of 5.08 cm needs about 0.236 m³ of compost (≈8.33 cu ft).',
} as const;
