/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangular EPS bean bag fill',
  inputs: {
    mode: 'new-fill' as const,
    shape: 'rectangular' as const,
    fillingMaterial: 'eps' as const,
    lengthM: 0.7,
    widthM: 0.6,
    heightM: 0.5,
    diameterM: null,
    customVolumeM3: null,
    densityKgPerM3: 20,
    targetFillFraction: 1,
    currentFillFraction: null,
    packageWeightKg: 1,
    packagePrice: null,
    currency: 'USD' as const,
    lengthUnit: 'cm' as const,
    packageMassUnit: 'kg' as const,
  },
  outputs: {
    geometricVolumeM3: 0.21,
    geometricVolumeLiters: 210,
    requiredFillMassKg: 4.2,
    exactPackageCount: 4.2,
    purchasePackageCount: 5,
  },
  prose:
    'A 70×60×50 cm rectangular bag filled 100% with EPS beads at 20 kg/m³ needs 4.2 kg of filling (buy 5×1 kg packages).',
} as const;
