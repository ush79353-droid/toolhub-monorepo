/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20% carry with zero hurdle',
  inputs: {
    initialFundValue: 100_000,
    finalFundValue: 150_000,
    holdPeriodYears: 10,
    hurdleRatePercent: 0,
    carriedInterestPercent: 20,
    gpCatchUp: 'no' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    fundReturnPercent: 50,
    totalProfit: 50_000,
    hurdleProfit: 0,
    profitAboveHurdle: 50_000,
    gpCarriedInterestAmount: 10_000,
    catchUpAmount: 0,
    residualCarryAmount: 10_000,
    formattedGpCarriedInterestAmount: '10,000.00',
  },
  prose:
    'A fund growing from 100,000 to 150,000 over 10 years with a 0% hurdle and 20% carry (no catch-up) yields GP carried interest of 10,000.',
} as const;
