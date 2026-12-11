/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Even-total monthly loan repayment',
  inputs: {
    principal: 10000,
    annualRatePercent: 5,
    compounding: 'monthly' as const,
    termYears: 5,
    termMonths: 0,
    extraMonthly: 0,
    paymentType: 'even_total' as const,
    currency: 'USD' as const,
  },
  outputs: {
    monthlyRepayment: 188.7123364401093,
    formattedMonthlyRepayment: '188.71',
    totalRepayment: 11322.740186406554,
    formattedTotalRepayment: '11,322.74',
    totalInterest: 1322.74018640656,
    formattedTotalInterest: '1,322.74',
    scheduledPayments: 60,
    actualPayments: 60,
  },
  prose:
    'A principal of 10000 at 5% APR over 5 years with monthly compounding and even-total payments has a monthly repayment of 188.71, 60 payments totaling 11,322.74, and total interest of 1,322.74.',
} as const;
