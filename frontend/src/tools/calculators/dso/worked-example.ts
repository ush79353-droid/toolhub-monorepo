/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual DSO from beginning and ending AR',
  inputs: {
    beginningAccountsReceivable: 20000,
    endingAccountsReceivable: 35000,
    sales: 500000,
    accountingPeriodDays: 365,
  },
  outputs: {
    averageAccountsReceivable: 27500,
    daysSalesOutstanding: 20.075,
    accountsReceivableTurnover: 18.181818181818183,
    formattedDaysSalesOutstanding: '20.08',
  },
  prose:
    'With beginning AR of 20000 and ending AR of 35000, average AR is 27500; against 500000 sales over 365 days, DSO is 20.075 days (about 20.08) and AR turnover is about 18.18.',
} as const;
