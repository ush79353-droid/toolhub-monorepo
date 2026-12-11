/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual DPO from AP and inventory-based purchases',
  inputs: {
    beginningAccountsPayable: 150000,
    endingAccountsPayable: 200000,
    beginningInventory: 500000,
    endingInventory: 400000,
    costOfGoodsSold: 1500000,
    accountingPeriodDays: 365,
  },
  outputs: {
    averageAccountsPayable: 175000,
    purchases: 1400000,
    daysPayableOutstanding: 45.625,
    accountsPayableTurnover: 8,
    formattedDaysPayableOutstanding: '45.63',
  },
  prose:
    'With beginning AP 150,000 and ending AP 200,000, purchases of 1,400,000 over 365 days yield a DPO of 45.63 days.',
} as const;
