/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Home improvement loan with application fee',
  inputs: {
    principal: 50000,
    termYears: 5,
    termMonths: 0,
    annualRatePercent: 7.5,
    applicationFee: 200,
    homeLoanFees: 0,
  },
  outputs: {
    monthlyPayment: 1001.8974297811762,
    aprPercent: 7.6691438865291115,
    paymentCount: 60,
    totalInterest: 10113.84578687145,
    totalPayments: 60313.845786870574,
    loanFees: 200,
    formattedMonthlyPayment: '1,001.90',
    formattedApr: '7.669',
    formattedTotalInterest: '10,113.85',
    formattedTotalPayments: '60,313.85',
  },
  prose:
    'A 50,000 loan at 7.5% for 5 years with a 200 application fee has a monthly payment of 1,001.90, an APR of 7.669%, and total payments of 60,313.85.',
} as const;
