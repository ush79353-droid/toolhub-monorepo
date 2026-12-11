/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20×15×10 cm piece at 10% linear shrinkage',
  inputs: {
    mode: 'originalToFinal' as const,
    lengthCm: 20,
    heightCm: 10,
    widthCm: 15,
    shrinkagePct: 10,
    unit: 'cm' as const,
    clayPreset: 'custom' as const,
    stagesApplied: false,
    combinedFromStages: null,
    testTile: null,
  },
  outputs: {
    final: { length: 18, height: 9, width: 13.5 },
    originalVolumeCm3: 3000,
    finalVolumeCm3: 2187,
    volumeReductionCm3: 813,
    volumetricShrinkagePct: 27.1,
  },
  prose:
    'A 20×15×10 cm clay piece at 10% linear shrinkage finishes at 18×13.5×9 cm; volume drops from 3,000 cm³ to 2,187 cm³ (about 27.1% volumetric shrinkage).',
} as const;
