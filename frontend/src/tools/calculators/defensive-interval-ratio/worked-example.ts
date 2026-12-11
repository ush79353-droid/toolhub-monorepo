/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha defensive interval',
  inputs: {
    solveTarget: 'dir' as const,
    currency: 'USD' as const,
    cashAndCashEquivalents: '10000000',
    marketableSecurities: '5000000',
    accountsReceivable: '17000000',
    annualOperatingExpenses: '110000000',
    annualNonCashCharges: '37000000',
    targetDays: '',
    dailyCashExpenditure: '',
    defensiveAssetsDirect: '',
  },
  outputs: {
    defensiveAssets: 32000000,
    annualCashOperatingExpenditure: 73000000,
    averageDailyCashExpenditure: 200000,
    defensiveIntervalDays: 160,
    formattedDefensiveAssets: '$32,000,000.00',
    formattedDailyExpenditure: '$200,000.00',
    formattedDirDays: '160 days',
  },
  prose:
    'With $32,000,000 defensive assets and $200,000 average daily cash expenditure, the defensive interval is 160 days.',
} as const;
