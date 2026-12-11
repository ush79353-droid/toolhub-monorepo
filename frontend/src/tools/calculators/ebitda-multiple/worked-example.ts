/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EV/EBITDA multiple from enterprise value components',
  inputs: {
    marketCapitalization: 450000000,
    debt: 100000000,
    minorityInterest: 5000000,
    preferredEquity: 10000000,
    cashAndCashEquivalents: 20000000,
    ebitda: 50000000,
  },
  outputs: {
    enterpriseValue: 545000000,
    ebitdaMultiple: 10.9,
    warning: null,
    multipleDisplay: '10.90',
  },
  prose:
    'With market cap 450,000,000, debt 100,000,000, minority interest 5,000,000, preferred equity 10,000,000, cash 20,000,000, and EBITDA 50,000,000, enterprise value is 545,000,000 and EV/EBITDA is 10.90×.',
} as const;
