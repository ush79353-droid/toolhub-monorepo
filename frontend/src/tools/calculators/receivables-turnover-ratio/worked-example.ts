/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Receivables turnover from sales and AR',
  inputs: {
    netCreditSales: 120000,
    openingAR: 20000,
    closingAR: 30000,
  },
  outputs: {
    averageAccountsReceivable: 25000,
    receivablesTurnoverRatio: 4.8,
  },
  prose:
    'With net credit sales of 120,000 and average accounts receivable of 25,000 (opening 20,000, closing 30,000), receivables turnover is 4.8 times.',
} as const;
