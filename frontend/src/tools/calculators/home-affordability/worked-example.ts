/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Affordable home price from a fixed monthly payment',
  inputs: {
    maximumHousingBudget: 2000,
    annualInterestRatePercent: 6,
    termMonths: 360,
    downPaymentMode: 'amount' as const,
    downPaymentAmount: 50000,
    downPaymentPercent: 0,
    annualPropertyTaxRatePercent: 0,
    annualHomeownersInsurance: 0,
    monthlyHoa: 0,
    annualMortgageInsuranceRatePercent: 0,
    closingCostMode: 'none' as const,
    closingCostAmount: 0,
    closingCostPercent: 0,
    currency: 'USD' as const,
    bindingLimit: 'payment' as const,
    monthlyIncome: null,
    monthlyDebt: 0,
  },
  outputs: {
    affordableHomePrice: 383584.89,
    loanAmount: 333584.89,
    downPayment: 50000,
    monthlyPrincipalAndInterest: 2000.01,
    totalMonthlyHousingPayment: 2000.01,
    formattedHomePrice: '383,584.89',
    formattedLoanAmount: '333,584.89',
    formattedMonthlyPi: '2,000.01',
  },
  prose:
    'With a $2,000 monthly housing budget, 6% interest, a 30-year term, and a $50,000 down payment, the affordable home price is $383,584.89 (loan $333,584.89).',
} as const;
