/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fully reconciled cashbook and bank statement',
  inputs: {
    cashbookBalance: 10000,
    bankStatementBalance: 8500,
    interestEarned: 100,
    bankCharges: 50,
    nsfChecks: 200,
    automaticPayments: 150,
    depositsInTransit: 2000,
    outstandingChecks: 600,
    cashbookExtras: [
      { description: 'credit', amount: 300, direction: 'add' as const },
      { description: 'correction', amount: 100, direction: 'subtract' as const },
    ],
    bankExtras: [
      { description: 'bank credit', amount: 100, direction: 'add' as const },
      { description: 'bank debit', amount: 100, direction: 'subtract' as const },
    ],
    currency: 'USD' as const,
  },
  outputs: {
    adjustedCashbookBalance: 9900,
    adjustedBankStatementBalance: 9900,
    unreconciledAmount: 0,
    status: 'reconciled' as const,
  },
  prose:
    'With a cashbook of 10000 and bank statement of 8500 plus the listed adjustments, both sides adjust to 9900 and the accounts reconcile.',
} as const;
