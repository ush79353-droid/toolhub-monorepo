/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annealed glass pane 40×40 cm at 12 mm',
  inputs: {
    densityGPerCm3: 2.5,
    shape: 'rectangular' as const,
    heightCm: 40,
    widthCm: 40,
    diameterCm: null,
    thicknessMm: 12,
    quantity: 1,
  },
  outputs: {
    volumeCm3: 1920,
    totalWeightKg: 4.8,
    weightPerPieceKg: 4.8,
  },
  prose:
    'One 40×40 cm annealed glass pane at 12 mm thickness and density 2.5 g/cm³ weighs 4.8 kg (volume 1920 cm³).',
} as const;
