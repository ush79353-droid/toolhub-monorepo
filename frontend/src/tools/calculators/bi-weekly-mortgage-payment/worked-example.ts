/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '300k mortgage at 7.5% for 30 years',
  inputs: {
    mortgageAmount: 300000,
    termMonths: 360,
    annualRatePercent: 7.5,
    compounding: 'monthly_uk_us' as const,
    mortgagePointsPercent: 0,
    upfrontFee: 0,
    extraPayment: 0,
    startDate: '2026-10-17',
  },
  outputs: {
    closingCosts: 0,
    monthlyPeriodicPayment: 2097.6435256583295,
    monthlyPaymentCount: 360,
    monthlyPayoffDate: '2056-10-17',
    biweeklyPeriodicPayment: 1048.8217628291648,
    biweeklyPaymentCount: 604,
    biweeklyPayoffDate: '2049-12-11',
    biweeklyTotalInterest: 333044.92653677665,
  },
  prose:
    'A $300,000 mortgage at 7.5% for 30 years has a monthly payment of about $2,097.64 and a biweekly payment of about $1,048.82, paying off on 12/11/2049 instead of 10/17/2056.',
} as const;
