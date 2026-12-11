/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangular epoxy coat 30×15 cm × 10 mm',
  inputs: {
    shape: 'rectangular' as const,
    thicknessMm: 10,
    lengthCm: 30,
    widthCm: 15,
    diameterCm: null,
  },
  outputs: {
    areaCm2: 450,
    volumeMl: 450,
    volumeL: 0.45,
  },
  prose:
    'A rectangular surface 30 cm by 15 cm coated 10 mm thick needs 450 mL (0.45 L) of epoxy.',
} as const;
