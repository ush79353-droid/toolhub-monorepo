/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FIFO COGS for two batches sold at 80',
  inputs: {
    batch1Price: 50,
    batch1Qty: 100,
    batch2Price: 60,
    batch2Qty: 100,
    unitsSold: 150,
    sellingPrice: 80,
    currency: 'PKR' as const,
  },
  outputs: {
    revenue: 12000,
    fifoCogs: 8000,
    grossProfit: 4000,
    grossMarginPercent: 33.33333333333333,
    revenueDisplay: '12,000.00',
    cogsDisplay: '8,000.00',
    profitDisplay: '4,000.00',
    marginDisplay: '33.3333',
  },
  prose:
    'Selling 150 units at 80 after buying 100 at 50 and 100 at 60 yields revenue 12000, FIFO COGS 8000, gross profit 4000, and margin 33.3333%.',
} as const;
