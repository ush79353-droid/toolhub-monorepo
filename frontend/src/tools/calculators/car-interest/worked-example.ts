/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Interest on a $25,000 auto loan at 6%',
  inputs: {
    carPrice: 30000,
    downPayment: 5000,
    tradeInValue: 0,
    annualRatePercent: 6,
    termYears: 5,
    termMonths: 0,
  },
  outputs: {
    loanAmount: 25000,
    paymentCount: 60,
    monthlyPayment: 483.3200382357069,
    totalInterest: 3999.202294142411,
    formattedMonthlyPayment: '483.32',
    formattedTotalInterest: '3,999.20',
  },
  prose:
    'A $30,000 car with a $5,000 down payment leaves a $25,000 loan; at 6% for 5 years the monthly payment is 483.32 and total interest is 3,999.20.',
} as const;
