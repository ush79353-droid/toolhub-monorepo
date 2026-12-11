/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly payment to clear balance in one year',
  inputs: {
    balance: 1000,
    annualRate: 0.18,
    dueDate: '2026-11-18',
    termYears: 1,
    termMonths: 0,
    minPaymentFloor: 25,
    minPaymentPercent: 3,
    minPaymentMethod: 'flat_percent' as const,
    compounding: 'daily_360' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    monthlyPayment: 91.74,
    months: 12,
    years: 1,
    remainingMonths: 0,
    payoffDateIso: '2027-10-20',
    payoffDateDisplay: 'Oct 20, 2027',
    totalPaid: 1100.9113438247145,
    totalInterest: 100.91134382471459,
    formattedMonthlyPayment: '91.74',
    formattedTotalPaid: '1,100.91',
    formattedTotalInterest: '100.91',
    paymentRaisedToMinimum: false,
  },
  prose:
    'To pay off a Rs1,000 balance at 18% APR in 1 year with daily 360 compounding from a 2026-11-18 due date, the monthly payment is Rs91.74, totaling about Rs1,100.91 paid (Rs100.91 interest) by Oct 20, 2027.',
} as const;
