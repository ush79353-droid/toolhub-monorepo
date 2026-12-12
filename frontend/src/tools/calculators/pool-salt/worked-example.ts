/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Raise 10,000 L from 1,000 to 3,200 ppm',
  inputs: {
    volumeLiters: 10000,
    currentPpm: 1000,
    targetPpm: 3200,
    bagWeightKg: 25,
    purityPercent: 100,
    inventoryBags: 0,
    pricePerBag: null,
    currency: 'USD' as const,
    replacementWaterPpm: 0,
    computeDilution: false,
    helperVolumeLiters: null,
    addSaltKg: null,
  },
  outputs: {
    pureSaltKg: 22,
    productSaltKg: 22,
    saltPounds: 48.501698,
    exactBags: 0.88,
    wholeBagsToPurchase: 1,
    status: 'add' as const,
    deltaPpm: 2200,
  },
  prose:
    'Raising a 10,000 L pool from 1,000 ppm to 3,200 ppm needs 22 kg (48.501698 lb) of pure salt — about 0.88 of a 25 kg bag (buy 1 whole bag).',
} as const;
