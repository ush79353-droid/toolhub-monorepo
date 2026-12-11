/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fixed payment payoff at 18% APR',
  inputs: {
    balance: 2000,
    annualRate: 0.18,
    repaymentMode: 'fixed' as const,
    fixedPayment: 100,
    additionalPayment: 0,
    minPaymentFloor: 20,
    minPaymentPercent: 2,
    minPaymentMethod: 'flat_percent' as const,
    compounding: 'monthly' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    months: 24,
    years: 2,
    remainingMonths: 0,
    totalPaid: 2395.6535443312164,
    totalInterest: 395.6535443312162,
    firstPayment: 100,
    formattedFirstPayment: '100.00',
    formattedTotalPaid: '2,395.65',
    formattedTotalInterest: '395.65',
    neverPaysOff: false,
  },
  prose:
    'A Rs2,000 balance at 18% APR paid with a fixed Rs100 monthly payment is paid off in 2 years (24 months), with about Rs395.65 in interest and Rs2,395.65 total paid.',
} as const;
