/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual ₹50,000 PPF at 7.1% from 5 Apr 2026',
  inputs: {
    investmentMode: 'fixed' as const,
    depositAmount: '50000',
    depositFrequency: 'annually' as const,
    annualInterestRate: '7.1',
    startDate: '2026-04-05',
    inflationRate: '0',
    extensionMode: 'standard' as const,
  },
  outputs: {
    maturityDate: '2042-03-31',
    maturityValue: 1505900.68,
    totalInvestment: 800000,
    totalInterest: 705900.68,
    inflationAdjustedValue: 1505900.68,
  },
  prose:
    'Depositing ₹50,000 annually from 5 Apr 2026 at 7.1% grows to a maturity value of ₹1,505,900.68 on 31 Mar 2042 (₹800,000 invested, ₹705,900.68 interest).',
} as const;
