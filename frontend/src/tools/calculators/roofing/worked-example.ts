/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '200 m² base at 6/12 pitch',
  inputs: {
    mode: 'pitch' as const,
    baseArea: '200',
    baseUnit: 'm2' as const,
    pitchRise: 6,
    angleDeg: '26.565',
    eaves: '0',
    eavesUnit: 'm' as const,
    squareFootprintApprox: false,
    price: '',
    priceUnit: 'm2' as const,
  },
  outputs: {
    baseAreaM2: 200,
    pitchRise: 6,
    pitchLabel: '6/12',
    angleDeg: 26.56505117707799,
    slopeFactor: 1.118033988749895,
    eavesApplied: false,
    roofAreaM2: 223.60679774997897,
    roofAreaDisplay: 223.60679774997897,
    cost: null,
    primaryValue: '223.6068 m²',
  },
  prose:
    'A 200 m² house base with a 6/12 pitch (slope factor 1.118034) has an estimated roof surface area of 223.6068 m² with no eaves overhang.',
} as const;
