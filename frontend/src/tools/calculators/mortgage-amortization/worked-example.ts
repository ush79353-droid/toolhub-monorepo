/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30-year mortgage amortization on a $400,000 home',
  inputs: {
    homePrice: 400000,
    downPaymentPercent: 20,
    termYears: 30,
    annualRatePercent: 6.5,
    includeOptionals: false,
    propertyTaxPercent: 0,
    homeInsuranceAnnual: 0,
    pmiInsuranceAnnual: 0,
    hoaFeeAnnual: 0,
    otherCostsAnnual: 0,
    startMonth: 1,
    startYear: 2025,
  },
  outputs: {
    downPayment: 80000,
    loanAmount: 320000,
    monthlyMortgage: 2022.6176751774892,
    totalMortgagePayments: 728142.3630638961,
    totalInterest: 408142.3630638961,
    paymentCount: 360,
    monthlyOutOfPocket: 2022.6176751774892,
    totalOutOfPocket: 728142.3630638961,
    payoffLabel: 'Jan. 2055',
  },
  prose:
    'A $400,000 home with 20% down at 6.5% for 30 years has a $320,000 loan, a monthly mortgage of about $2,022.62, total interest of about $408,142.36, and is paid off in Jan. 2055.',
} as const;
