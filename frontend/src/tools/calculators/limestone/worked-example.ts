/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Limestone volume and weight with 10% waste',
  inputs: {
    densityKgM3: 2410,
    lengthM: 10,
    widthM: 3,
    depthCm: 10,
    wastePercent: 10,
    pricePerTonne: null,
    pricePerM3: null,
  },
  outputs: {
    baseVolumeM3: 3,
    volumeNeededM3: 3.3,
    weightKg: 7953,
    weightT: 7.953,
    interpretation: '3.3 m³ · 7.953 t (2410 kg/m³).',
  },
  prose:
    'A 10×3 m bed 10 cm deep at 2410 kg/m³ with 10% waste needs 3.3 m³ and weighs 7953 kg (7.953 t).',
} as const;
