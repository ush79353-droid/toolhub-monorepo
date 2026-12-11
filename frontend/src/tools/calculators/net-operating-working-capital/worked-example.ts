/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha NOWC of $1,000',
  inputs: {
    cash: 1000,
    accountsReceivable: 15000,
    inventories: 5000,
    accountsPayable: 18000,
    accruedExpenses: 2000,
  },
  outputs: {
    currentOperatingAssets: 21000,
    currentOperatingLiabilities: 20000,
    netOperatingWorkingCapital: 1000,
  },
  prose:
    'With cash $1,000, AR $15,000, and inventories $5,000 against AP $18,000 and accrued expenses $2,000, current operating assets are $21,000, liabilities $20,000, and NOWC is $1,000.',
} as const;
