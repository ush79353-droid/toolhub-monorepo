/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Straight-line accumulated depreciation after 2 years',
  inputs: {
    method: 'straight-line' as const,
    assetCost: 25000,
    usefulLifeYears: 15,
    yearsElapsed: 2,
    salvageValue: 3000,
    estimatedLifetimeUnits: 100000,
    unitsProduced: 10000,
    currency: 'USD' as const,
  },
  outputs: {
    accumulatedDepreciation: 2933.33,
    netBookValue: 22066.67,
    depreciableAmount: 22000,
  },
  prose:
    'A 25,000 asset with 3,000 salvage and 15-year life has 2,933.33 of straight-line accumulated depreciation after 2 years and a net book value of 22,066.67.',
} as const;
