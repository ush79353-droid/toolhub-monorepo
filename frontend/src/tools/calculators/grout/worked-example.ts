/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2×1 m area with 30×30 cm tiles',
  inputs: {
    lengthM: 2,
    widthM: 1,
    tileLengthCm: 30,
    tileWidthCm: 30,
    gapWidthMm: 3,
    gapDepthMm: 10,
  },
  outputs: {
    areaM2: 2,
    tileAreaCm2: 900,
    ratioR: 0.98029605,
    groutAreaM2: 0.0394079,
    volumeCm3: 394.079,
    densityKgM3: 1600,
    dryMaterialPct: 50,
    wetWeightKg: 0.6305,
    dryWeightKg: 0.3153,
    weightPerBagKg: 1,
    bagsNeeded: 1,
    interpretation: '394.08 cm³ grout · 1 bag(s) @ 1 kg.',
  },
  prose:
    'A 2×1 m area with 30×30 cm tiles, 3 mm gaps and 10 mm depth needs 394.079 cm³ of grout (1 bag at 1 kg).',
} as const;
