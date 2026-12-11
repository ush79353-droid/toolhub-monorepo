/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CAC from marketing, sales, and new customers',
  inputs: {
    costOfMarketing: 50000,
    costOfSales: 30000,
    newCustomers: 200,
    currency: 'PKR',
  },
  outputs: {
    costOfMarketing: 50000,
    costOfSales: 30000,
    newCustomers: 200,
    cac: 400,
    currency: 'PKR',
    formattedCac: '400',
    shareCac: 'PKR\u00a0400.00',
  },
  prose:
    'With marketing costs of 50000, sales costs of 30000, and 200 new customers, CAC is 400 PKR per customer.',
} as const;
