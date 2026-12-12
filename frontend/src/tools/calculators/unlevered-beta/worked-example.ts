/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hamada unlevered beta from defaults',
  inputs: {
    taxRateMode: 'calculated' as const,
    netIncome: '80000',
    preTaxIncome: '100000',
    totalDebt: '2000000',
    shareholdersEquity: '1000000',
    leveredBeta: '1.20',
  },
  outputs: {
    leveredBeta: 1.2,
    unleveredBeta: 0.4615384615384615,
    formattedUnleveredBeta: '0.4615',
    formattedTaxRate: '20.00%',
    formattedDebtToEquity: '2.00×',
  },
  prose:
    'With levered beta 1.20, tax rate 20.00%, and debt-to-equity 2.00×, unlevered beta is 0.4615.',
} as const;