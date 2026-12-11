/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Opportunity cost of spending 100,000 PKR',
  inputs: {
    moneyToSpend: 100_000,
    annualReturnPercent: 10,
    years: 1,
    months: 0,
    incomeTaxPercent: 20,
    inflationPercent: 5,
    currency: 'PKR' as const,
  },
  outputs: {
    netReturn: 0.08,
    totalSavingsAfterTax: 108_000,
    realSavings: 102_857.14,
    opportunityCost: 2_857.14,
    formattedOpportunityCost: '2,857.14',
  },
  prose:
    'Spending 100,000 PKR instead of investing at 10% for 1 year with 20% tax and 5% inflation forgoes about 2,857.14 PKR of real return (opportunity cost).',
} as const;
