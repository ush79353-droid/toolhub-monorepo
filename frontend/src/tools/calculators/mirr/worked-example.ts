/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five-year MIRR with financing and reinvestment rates',
  inputs: {
    financingRatePercent: 10,
    reinvestmentRatePercent: 8,
    initialInvestment: 1000,
    cashFlows: [300, 400, 500, 200, 100],
  },
  outputs: {
    mirrPercent: 12.61462420906505,
    formattedMirr: '12.6146',
    yearsUsed: 5,
  },
  prose:
    'An initial investment of 1000 with year cash flows 300, 400, 500, 200, and 100, financed at 10% and reinvested at 8%, has a MIRR of 12.6146%.',
} as const;
