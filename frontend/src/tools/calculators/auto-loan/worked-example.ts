/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard 60-month auto loan at 6% APR',
  inputs: {
    autoPrice: 30000,
    downPaymentValue: 5000,
    downPaymentMode: 'amount' as const,
    loanTermValue: 60,
    loanTermUnit: 'months' as const,
    annualInterestRate: 6,
    tradeInValue: 0,
    tradeInOwed: 0,
    salesTaxRate: 0,
    taxPolicy: 'after-trade-in' as const,
    salesTaxInclusion: 'finance' as const,
    additionalFees: 0,
    feesInclusion: 'finance' as const,
    startDate: '2026-01-15',
    currency: 'USD' as const,
  },
  outputs: {
    amountFinanced: 25000,
    estimatedMonthlyPayment: 483.32,
    finalMonthlyPayment: 483.35,
    totalLoanPayments: 28999.23,
    totalInterest: 3999.23,
    upfrontCosts: 5000,
    totalEstimatedCost: 33999.23,
    payoffDate: '2031-01-15',
    monthlyScheduleLength: 60,
  },
  prose:
    'A $30,000 car with a $5,000 down payment financed over 60 months at 6% APR has a monthly payment of $483.32, $3,999.23 in total interest, and a payoff date of 2031-01-15.',
} as const;
