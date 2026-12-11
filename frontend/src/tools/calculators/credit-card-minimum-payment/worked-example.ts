/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Minimum payment payoff with daily 360 compounding',
  inputs: {
    balance: 1500,
    annualRate: 0.18,
    dueDate: '2026-11-18',
    minPaymentFloor: 25,
    minPaymentPercent: 3,
    minPaymentMethod: 'flat_percent' as const,
    monthlyFixPayment: 0,
    compounding: 'daily_360' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    months: 86,
    years: 7,
    remainingMonths: 2,
    payoffDateIso: '2034-01-18',
    payoffDateDisplay: '01/18/2034',
    totalPaid: 2510.829705034393,
    totalInterest: 1010.8297050343932,
    formattedTotalPaid: '2,510.83',
    formattedTotalInterest: '1,010.83',
    neverPaysOff: false,
  },
  prose:
    'A Rs1,500 balance at 18% APR paying only the Rs25 / 3% minimum (daily 360 compounding) from a 2026-11-18 due date takes 7 years and 2 months, paying off on 01/18/2034 with about Rs1,010.83 interest and Rs2,510.83 total paid.',
} as const;
