/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100,000 loan with 12-month capitalized deferment',
  inputs: {
    principal: 100000,
    annualRatePercent: 5,
    compounding: 'monthly' as const,
    termMonths: 120,
    originalPayment: 0,
    estimationUsesPayment: false,
    interestTreatment: 'capitalized' as const,
    repaymentType: 'increased_original_term' as const,
    deferredMonths: 12,
    paymentsBefore: 0,
    balanceDate: { y: 2024, m: 11, d: 16 },
  },
  outputs: {
    originalMonthlyPayment: 1060.6551523907551,
    originalTermMonths: 120,
    balanceAtDefermentStart: 100000,
    balanceAfterDeferment: 105116.1897881733,
    deferredInterest: 5116.189788173302,
    cashDuringDeferment: 0,
    without: {
      monthlyPayment: 1060.6551523907551,
      interest: 27278.618286890618,
      totalPaid: 127278.61828689062,
      termMonths: 120,
      paymentCount: 120,
      payoffDate: 'Oct 31, 2034',
    },
    withDefer: {
      monthlyPayment: 1210.651872208062,
      interest: 30750.402198470707,
      totalPaid: 130750.4021984707,
      termMonths: 108,
      paymentCount: 108,
      payoffDate: 'Oct 31, 2034',
    },
  },
  prose:
    'A 100,000 loan at 5% monthly compounding over 120 months has a payment of about 1,060.66; after 12 months of capitalized deferment the balance is about 105,116.19 and the new payment is about 1,210.65.',
} as const;
