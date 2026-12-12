/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Commission above margin and base-pay threshold',
  inputs: {
    revenue: 10000,
    cogs: 4000,
    sellingExpenses: 200,
    discountRatePercent: 0,
    baseSalary: 750,
    commissionRatePercent: 10,
    commissionBase: 'gross-margin-and-base-pay-target' as const,
    salesQuota: 6000,
    basePayTargetPercent: 10,
    grossMarginTargetPercent: 50,
    currency: 'PKR' as const,
  },
  outputs: {
    defined: true,
    grossProfit: 6000,
    discount: 0,
    salesThreshold: 6250,
    commissionBaseAmount: 3750,
    commission: 375,
    totalLaborCost: 1125,
    operationalCost: 1325,
    operationalProfit: 4675,
    grossSalesMargin: 5800,
    operationalMarginPercent: 46.8,
    grossMarginRatePercent: 60,
    laborCostToSalesPercent: 11.3,
  },
  prose:
    'On PKR 10,000 revenue with COGS 4,000 and a 10% commission above the PKR 6,250 margin/base-pay threshold, commission is PKR 375 and operational profit is PKR 4,675.',
} as const;
