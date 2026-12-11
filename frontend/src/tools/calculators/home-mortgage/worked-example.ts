/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30-year home mortgage with PMI',
  inputs: {
    homeValue: 150000,
    downPayment: 15000,
    annualRatePercent: 4.5,
    termYears: 30,
    interestMethod: 'monthly_us_uk' as const,
    paymentFrequency: 'monthly' as const,
    firstDay: '2024-01-01',
    annualPmiPercent: 0.5,
    otherCostsPeriodic: 0,
  },
  outputs: {
    loanAmount: 135000,
    periodicPayment: 684.0251682649458,
    paymentCount: 360,
    totalInterest: 111249.0605753752,
    totalPmi: 4106.25,
    totalWithCosts: 250355.31057537522,
    payoffDate: '2054-01-01',
    formattedPeriodicPayment: '684.03',
    formattedLoanAmount: '135,000.00',
    formattedTotalInterest: '111,249.06',
    formattedTotalWithCosts: '250,355.31',
  },
  prose:
    'A 150,000 home with a 15,000 down payment at 4.5% for 30 years has a monthly payment of 684.03 on a 135,000 loan, totaling 250,355.31 including interest and PMI, with payoff on 2054-01-01.',
} as const;
