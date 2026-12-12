/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual rent growing 3% for 5 years',
  inputs: {
    currentAnnualRent: 12000,
    averageRentChangePercent: 3,
    numberOfYears: 5,
  },
  outputs: {
    futureAnnualRent: 13911.288891600001,
  },
  prose:
    'A current annual rent of 12000 growing at 3% per year for 5 years becomes about 13911.29.',
} as const;
