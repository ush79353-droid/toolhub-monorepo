/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Net debt from cash and debt components',
  inputs: {
    cash: 50000,
    cashEquivalents: 25000,
    accountsPayable: 30000,
    currentLongTermDebt: 40000,
    currentLeases: 10000,
    otherShortTerm: 5000,
    nonCurrentLongTermDebt: 200000,
    nonCurrentLeases: 20000,
    otherLongTerm: 15000,
  },
  outputs: {
    cashTotal: 75000,
    shortTermDebt: 85000,
    longTermDebt: 235000,
    netDebt: 245000,
  },
  prose:
    'With 75,000 in cash and equivalents, 85,000 short-term debt, and 235,000 long-term debt, net debt is 245,000.',
} as const;
