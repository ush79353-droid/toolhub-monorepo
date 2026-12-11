/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Semicircle arch 4 m wide with 20 cm balloons',
  inputs: {
    heightMeters: 2,
    widthMeters: 4,
    geometry: 'semicircle' as const,
    measuredLengthMeters: null,
    archType: 'regular' as const,
    balloonDiameterMeters: 0.2,
    packingFactor: 1,
    balloonsPerCluster: 4,
    clusterSpacingFactor: 0.85,
    extraPercent: 10,
    pricingMode: 'individual' as const,
    balloonKind: 'normal' as const,
    pricePerBalloon: 25,
    balloonsPerPack: null,
    pricePerPack: null,
    currency: 'PKR' as const,
    colors: [{ id: 'a', label: 'Main', hex: '#0d9488', percent: 100 }],
    materials: [] as const,
    dimUnit: 'm' as const,
    diameterUnit: 'cm' as const,
  },
  outputs: {
    archLengthMeters: 6.283185307179586,
    baseBalloons: 32,
    extraBalloons: 4,
    recommendedBalloons: 36,
    balloonCost: 900,
    totalProjectCost: 900,
  },
  prose:
    'A 4 m wide semicircle arch with 20 cm balloons packed at factor 1 needs 32 balloons plus 10% extras (36 total), costing 900 PKR at 25 each.',
} as const;
