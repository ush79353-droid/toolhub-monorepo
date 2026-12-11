/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangular bed with 10% waste',
  inputs: {
    shape: 'rectangular' as const,
    lengthM: 4,
    widthM: 5,
    diameterM: null,
    depthCm: 5,
    wastePercent: 10,
  },
  outputs: {
    areaM2: 20,
    depthM: 0.05,
    baseVolumeM3: 1,
    wastePercent: 10,
    orderVolumeM3: 1.1,
    interpretation: '1.1 m³ rock for 20 m² × 5 cm (+10% waste).',
  },
  prose:
    'A 4 m by 5 m rectangular bed at 5 cm depth with 10% waste needs 1.1 m³ of landscape rock (base volume 1 m³ over 20 m²).',
} as const;
