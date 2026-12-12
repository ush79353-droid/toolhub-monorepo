/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$300k rental with 20% down',
  inputs: {
    purchasePrice: 300000,
    downPaymentPercent: 20,
    interestRatePercent: 6,
    loanTermMonths: 360,
    monthlyRent: 2500,
    vacancyRatePercent: 5,
    managementFeePercent: 8,
    propertyTax: 3600,
    insurance: 1200,
    maintenance: 1800,
    hoa: 1200,
    other: 600,
    appreciationPercent: 3,
    holdingYears: 5,
  },
  outputs: {
    downPayment: 60000,
    loanAmount: 240000,
    monthlyMortgagePayment: 1438.9212603666167,
    annualGrossRent: 30000,
    vacancyLoss: 1500,
    effectiveRentalIncome: 28500,
    managementFee: 2280,
    annualOperatingExpenses: 10680,
    noi: 17820,
    annualDebtService: 17267.0551243994,
    annualCashFlow: 552.9448756005986,
    capRatePercent: 5.94,
    cashOnCashReturnPercent: 0.9215747926676643,
    sellingPrice: 347782.22229,
    outstandingLoanBalance: 223330.45637476657,
    netSaleProceeds: 124451.76591523344,
    cumulativeOperatingCashFlow: 2764.7243780029976,
    totalInvestmentProfit: 67216.49029323643,
    totalRoiPercent: 112.02748382206072,
  },
  prose:
    'A $300,000 property with 20% down, 6% interest, $2,500 monthly rent, 5% vacancy, and 8% management yields NOI of 17820, about $552.94 annual cash flow, a 5.94% cap rate, and about 112.03% total ROI over 5 years.',
} as const;
