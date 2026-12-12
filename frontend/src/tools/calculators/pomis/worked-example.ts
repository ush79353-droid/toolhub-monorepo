/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Individual POMIS ₹4,50,000 at 6.6%',
  inputs: {
    accountType: 'individual' as const,
    investmentAmount: '450000',
    annualInterestRate: '6.6',
    investmentStartDate: '2026-01-15',
  },
  outputs: {
    monthlyIncome: 2475,
    annualIncome: 29700,
    totalInterest: 148500,
    totalCashReceived: 598500,
    investmentTermYears: 5,
    maturityDate: '2031-01-15',
  },
  prose:
    'An individual POMIS investment of ₹4,50,000 at 6.6% for 5 years starting 2026-01-15 pays ₹2,475 monthly (₹1,48,500 total interest) and matures on 2031-01-15 with ₹5,98,500 total cash received.',
} as const;
