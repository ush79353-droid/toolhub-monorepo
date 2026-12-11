/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100×4 m driveway with 15 cm slab',
  inputs: {
    lengthM: 100,
    widthM: 4,
    depthM: 0.15,
    gravelDepthM: 0.08,
    edgeRebarSpacingM: 0.08,
    rebarSpacingM: 0.3,
    singleRebarLengthM: 6,
    priceConcretePkrM3: 90,
    priceGravelPkrM3: 15,
    priceRebarPkrM: 2,
    priceFormsPkrM: 0.8,
  },
  outputs: {
    concreteM3: 60,
    gravelM3: 32,
    rebarLengthM: 2555.904,
    rebarPieces: 425.984,
    formsLengthM: 208,
    costConcretePkr: 5400,
    costGravelPkr: 480,
    costRebarPkr: 5111.81,
    costFormsPkr: 166.4,
    totalCostPkr: 11158.21,
    interpretation: '60 m³ concrete · 2555.9 m rebar · forms 208 m.',
  },
  prose:
    'A 100×4 m driveway with a 15 cm slab and 8 cm gravel needs 60 m³ concrete, 32 m³ gravel, 2555.904 m rebar (425.984 pieces), and 208 m of forms, for a total estimated cost of 11158.21.',
} as const;
