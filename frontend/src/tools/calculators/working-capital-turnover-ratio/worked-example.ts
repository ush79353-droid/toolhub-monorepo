/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha working capital turnover',
  inputs: {
    openingCurrentAssets: 500_000,
    closingCurrentAssets: 700_000,
    openingCurrentLiabilities: 200_000,
    closingCurrentLiabilities: 300_000,
    revenue: 3_500_000,
  },
  outputs: {
    averageCurrentAssets: 600_000,
    averageCurrentLiabilities: 250_000,
    averageWorkingCapital: 350_000,
    workingCapitalTurnover: 10,
  },
  prose:
    'With average current assets of 600000, average current liabilities of 250000, and revenue of 3500000, average working capital is 350000 and turnover is 10×.',
} as const;