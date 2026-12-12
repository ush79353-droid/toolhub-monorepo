/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12 mm C1020 round bar × 12 m',
  inputs: {
    steelType: 'c1020' as const,
    shape: 'roundBar' as const,
    diameterMm: 12,
    lengthMm: 12000,
    quantity: 1,
  },
  outputs: {
    densityKgM3: 7850,
    areaMm2: 113.0973,
    volumeMm3: 1357168.0264,
    weightPerPieceKg: 10.6538,
    totalWeightKg: 10.6538,
    interpretation: '1 × 10.654 kg = 10.654 kg.',
  },
  prose:
    'A 12 mm C1020 round bar 12 m long weighs 10.6538 kg.',
} as const;
