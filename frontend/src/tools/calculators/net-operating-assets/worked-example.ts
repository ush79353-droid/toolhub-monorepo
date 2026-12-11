/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha net operating assets',
  inputs: {
    cash: 250000,
    accountsReceivable: 300000,
    inventory: 400000,
    prepaidExpenses: 100000,
    fixedAssets: 500000,
    accountsPayable: 400000,
    accruedOperatingExpenses: 200000,
  },
  outputs: {
    operatingAssets: 1550000,
    operatingLiabilities: 600000,
    netOperatingAssets: 950000,
  },
  prose:
    'With operating assets of 1,550,000 and operating liabilities of 600,000, net operating assets are 950,000.',
} as const;
