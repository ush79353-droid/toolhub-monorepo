/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '26 acres vs 18 acres land comparison',
  inputs: {
    optionA: { area: 26, areaUnit: 'acre' as const, cost: 309900, currency: 'USD' as const },
    optionB: { area: 18, areaUnit: 'acre' as const, cost: 247500, currency: 'USD' as const },
  },
  outputs: {
    pricePerAcreA: 11919.23076923077,
    pricePerAcreB: 13750,
    cheaperOption: 'A' as const,
    savingsPerAcre: 1830.7692307692305,
    savingsPercentage: 15.35979348176831,
  },
  prose:
    'A 26-acre parcel costing 309900 (11919.23076923077 per acre) is cheaper than an 18-acre parcel costing 247500 (13750 per acre); option A saves 1830.7692307692305 per acre (~15.35979348176831%).',
} as const;
