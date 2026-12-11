/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Car loan EMI with sales tax and down payment',
  inputs: {
    carPrice: 25000,
    salesTaxPercent: 8,
    moneyYouHave: 5000,
    tradeInValue: 2000,
    termYears: 5,
    termMonths: 0,
    annualRatePercent: 6.5,
  },
  outputs: {
    salesTaxAmount: 2000,
    loanAmount: 20000,
    paymentCount: 60,
    monthlyPayment: 391.32296437457336,
    totalInterest: 3479.377862474401,
  },
  prose:
    'A $25,000 car with 8% sales tax, $5,000 down, and a $2,000 trade-in leaves a $20,000 loan; at 6.5% for 5 years the monthly EMI is 391.32296437457336 and total interest is 3479.377862474401.',
} as const;
