/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1.8 m tree with 12 light rotations',
  inputs: {
    heightM: 1.8,
    diameterM: 1,
    lengthUnit: 'cm',
    rotations: 12,
    baubleDiameterM: 0.06,
    baubleDensity: 'medium',
    customBaubleCount: null,
  },
  outputs: {
    lateralAreaM2: 2.93448970690825,
    lateralAreaFormatted: '2.93 m²',
    coneVolumeM3: 0.47123889803846897,
    coneVolumeFormatted: '0.4712 m³',
    strandLengthM: 19.042765384837846,
    strandLengthFormatted: '1904.3 cm',
    baubleCount: 53,
    baubleCoveragePercent: 5.106644921038685,
    baubleSummary: '≈ 53 baubles · ~5.11% surface footprint · 18 /m²',
  },
  prose:
    'A 1.8 m tall, 1 m wide tree with 12 light rotations needs about 1904.3 cm of strand and ≈ 53 medium baubles covering ~5.11% of the 2.93 m² lateral surface.',
} as const;
