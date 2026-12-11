/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Accelerated biweekly on a $300,000 mortgage',
  inputs: {
    loanAmount: 300000,
    termMonths: 360,
    annualRatePercent: 7.5,
    accelerationType: 'accelerated_biweekly' as const,
    compounding: 'monthly_uk_us' as const,
    mortgagePointsPercent: 0,
    upfrontFee: 0,
    dueDate: '2026-11-15',
    extraPayment: 0,
  },
  outputs: {
    closingCosts: 0,
    withoutPeriodicPayment: 2097.6435256583295,
    withoutPaymentCount: 361,
    withoutTotalInterest: 455151.6692370097,
    withoutPayoffDate: '2056-12-15',
    acceleratedPeriodicPayment: 1048.8217628291648,
    acceleratedPaymentCount: 604,
    acceleratedTotalInterest: 333044.92653677665,
    acceleratedPayoffDate: '2050-01-09',
    termSavedYears: 6,
    termSavedMonths: 11,
    interestDifference: -122106.74270023307,
  },
  prose:
    'A $300,000 loan at 7.5% for 30 years has a monthly payment of about $2,097.64; switching to accelerated biweekly (about $1,048.82) pays off on 2050-01-09, saving 6 yrs 11 mos and about $122,106.74 in interest.',
} as const;
