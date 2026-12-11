/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Round column 30 cm × 3 m',
  inputs: {
    shape: 'round' as const,
    diameterM: 0.3,
    heightM: 3,
    quantity: 1,
    supplyMode: 'premix' as const,
    densityKgM3: 2400,
    bagSizeKg: 25,
    wastePct: 5,
    mixId: '1:2:4',
  },
  outputs: {
    volumeM3: 0.212058,
    volumeWithWasteM3: 0.22266,
    weightKg: 534.3849,
    bagsNeeded: 22,
    interpretation: '0.2121 m³ · 22 bags @5% waste.',
  },
  prose:
    'A round column 30 cm in diameter and 3 m tall needs 0.212058 m³ of concrete, or about 22 bags of 25 kg premix after 5% waste.',
} as const;
