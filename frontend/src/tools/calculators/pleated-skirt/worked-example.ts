/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Knife pleats for 72 cm waist',
  inputs: {
    waistCm: 72,
    skirtLengthCm: 60,
    seamAllowanceCm: 1,
    hemAllowanceCm: 4,
    pleatType: 'knife' as const,
    desiredPleatWidthCm: 6,
    foldDepthCm: null,
    waistbandThicknessCm: 4,
    waistbandConstruction: 'folded' as const,
    closureOverlapCm: 2,
    availableFabricWidthCm: null,
  },
  outputs: {
    numberOfPleats: 12,
    flatPleatedWidthCm: 216,
    skirtFabricLengthCm: 65,
    skirtFabricWidthCm: 218,
    waistbandFabricLengthCm: 76,
    waistbandFabricWidthCm: 10,
  },
  prose:
    'A 72 cm waist with 6 cm knife pleats needs 12 pleats, a 216 cm flat strip, and about 218 × 65 cm of skirt fabric plus a 76 × 10 cm folded waistband.',
} as const;
