/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20×20 ft deck, 1 coat',
  inputs: {
    floorLengthFt: 20,
    floorWidthFt: 20,
    railingAreaFt2: 0,
    stepsAreaFt2: 0,
    coats: 1,
    coverageFt2PerGal: 175,
  },
  outputs: {
    floorAreaFt2: 400,
    railingAreaFt2: 0,
    stepsAreaFt2: 0,
    totalAreaFt2: 400,
    gallons: 2.286,
    liters: 8.652,
    coats: 1,
    coverageFt2PerGal: 175,
    interpretation:
      '400.0 ft² × 1 coat(s) ÷ 175 ft²/gal ≈ 2.286 US gal (8.65 L).',
  },
  prose:
    'A 20×20 ft deck (400 ft²) with 1 coat at 175 ft²/gal needs about 2.286 US gal (8.652 L) of stain.',
} as const;
