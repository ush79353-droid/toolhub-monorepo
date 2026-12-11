/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Baseline $100,000 mortgage without prepayments',
  inputs: {
    mortgageAmount: 100000,
    annualRatePercent: 6,
    termPeriods: 360,
    interestMethod: 'monthly_us_uk' as const,
    paymentFrequency: 'monthly' as const,
    dueDate: '2026-11-17',
    periodicPrepayment: 0,
    periodicStartDate: '2026-11-17',
    lumpSumPrepayment: 0,
    lumpSumDate: '2026-11-17',
    currency: 'PKR' as const,
  },
  outputs: {
    hasPrepayments: false,
    paymentCount: 360,
    periodicPayment: 599.5505251527569,
    formattedPeriodicPayment: '599.55',
    totalInterest: 115838.18905498821,
    formattedTotalInterest: '115,838.19',
    totalPayment: 215838.18905498876,
    formattedTotalPayment: '215,838.19',
    payoffDate: '2056-10-17',
    formattedPayoffDate: '10/17/2056',
    formattedTerm: '30 years 0 months',
  },
  prose:
    'A $100,000 mortgage at 6% for 360 monthly payments has a payment of 599.55, total interest of 115,838.19, total payment of 215,838.19, and pays off on 10/17/2056.',
} as const;
