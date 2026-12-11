/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10×20 cm cylinders ×10',
  inputs: {
    diameterCm: 10,
    heightCm: 20,
    quantity: 10,
    supplyMode: 'premix' as const,
    densityKgM3: 2400,
    bagSizeKg: 25,
    wastePct: 5,
    mixId: '1:2:4',
  },
  outputs: {
    volumeCm3: 15707.9633,
    volumeWithWasteCm3: 16493.3614,
    weightKg: 39.5841,
    bagsNeeded: 2,
    interpretation: '15707.96 cm³ · 2 bags @5% waste.',
  },
  prose:
    'Ten cylinders each 10 cm in diameter and 20 cm tall need 15707.9633 cm³ of concrete, or about 2 bags of 25 kg premix after 5% waste.',
} as const;
