/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Tap vs bottled drinking water cost',
  inputs: {
    waterLitersPerDay: 2,
    peopleInHousehold: 1,
    tapCostPkrPerM3: 50,
    bottleCapacityMl: 500,
    bottleCostPkr: 40,
  },
  outputs: {
    tapCostPerYearPkr: 36.53,
    bottledCostPerYearPkr: 58440,
    bottledMoreExpensivePct: 159900,
    savings5y: 292017.38,
  },
  prose:
    'Drinking 2 L/day (1 person) at Rs50/m³ tap vs Rs40 per 500 mL bottle costs about Rs36.53/year for tap versus Rs58,440/year bottled — bottled is about 159900% more expensive, saving roughly Rs292,017.38 over 5 years on tap.',
} as const;
