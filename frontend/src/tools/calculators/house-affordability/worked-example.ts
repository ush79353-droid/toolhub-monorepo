/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fixed monthly budget of 3,500 with taxes and fees',
  inputs: {
    monthlyHousingBudget: 3500,
    annualInterestRatePercent: 7.3,
    termMonths: 360,
    downPaymentMode: 'percentage' as const,
    downPaymentValue: 20,
    includeTaxesAndFees: true,
    propertyTax: 1.5,
    propertyTaxMode: 'annualPercentage' as const,
    hoaFee: 0,
    hoaMode: 'annualPercentage' as const,
    insurance: 0.5,
    insuranceMode: 'annualPercentage' as const,
    maintenance: 1.5,
    maintenanceMode: 'annualPercentage' as const,
    currency: 'USD' as const,
  },
  outputs: {
    housePrice: 416611.41,
    loanAmount: 333289.13,
    downPayment: 83322.28,
    monthlyPi: 2284.93,
    monthlyTax: 520.76,
    monthlyInsurance: 173.59,
    monthlyHoa: 0,
    monthlyMaintenance: 520.76,
    totalMonthlyHousingCosts: 3500.05,
    monthlyHousingBudget: 3500,
    budgetDifference: -0.05,
    formattedHousePrice: '416,611.41',
    formattedLoanAmount: '333,289.13',
    formattedDownPayment: '83,322.28',
    formattedMonthlyPi: '2,284.93',
    formattedTotalHousing: '3,500.05',
  },
  prose:
    'A monthly housing budget of 3,500 at 7.3% for 360 months with 20% down and taxes/fees included supports a house price of 416,611.41 (loan 333,289.13) with total monthly housing costs of 3,500.05.',
} as const;
