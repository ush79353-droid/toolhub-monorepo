/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Grey-zone Altman Z-Score from balance-sheet inputs',
  inputs: {
    currency: 'USD' as const,
    workingCapitalSource: 'balance-sheet' as const,
    marketEquitySource: 'direct' as const,
    retainedEarningsSource: 'direct' as const,
    currentAssets: '1500000',
    currentLiabilities: '700000',
    accountsReceivable: '',
    inventory: '',
    accountsPayable: '',
    workingCapital: '',
    sharesOutstanding: '',
    sharePrice: '',
    marketValueOfEquity: '3000000',
    beginningRetainedEarnings: '',
    netIncome: '',
    dividendPerShare: '',
    otherDividends: '',
    retainedEarnings: '1000000',
    ebit: '500000',
    totalAssets: '5000000',
    totalLiabilities: '2000000',
    sales: '6000000',
  },
  outputs: {
    zScore: 2.902,
    riskZone: 'grey',
    formattedZScore: '2.902',
    x1: 0.16,
    x2: 0.2,
    x3: 0.1,
    x4: 1.5,
    x5: 1.2,
  },
  prose:
    'With WC $800,000, RE $1,000,000, EBIT $500,000, MVE $3,000,000, TA $5,000,000, TL $2,000,000, and sales $6,000,000, the Altman Z-Score is 2.902 (grey zone).',
} as const;
