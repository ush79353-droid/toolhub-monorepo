/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$800k home, 20% down, 25 years at 5%',
  inputs: {
    homePrice: 800000,
    downPaymentPercent: 20,
    loanTermYears: 25,
    interestRatePercent: 5,
    includeOptionals: true,
    propertyTaxPercent: 0.3,
    homeInsuranceAnnual: 2500,
    mortgageInsuranceAnnual: 0,
    condoHoaFeeAnnual: 0,
    otherCostsAnnual: 6000,
    startMonth: 11,
    startYear: 2026,
  },
  outputs: {
    downPayment: 160000,
    loanAmount: 640000,
    paymentCount: 300,
    monthlyMortgagePayment: 3722.2719042369,
    totalMortgagePayments: 1116681.57127107,
    totalInterest: 476681.57127107005,
    monthlyPropertyTax: 200,
    monthlyHomeInsurance: 208.33333333333334,
    monthlyOtherCosts: 500,
    monthlyOutOfPocket: 4630.605237570233,
    payoffMonth: 11,
    payoffYear: 2051,
  },
  prose:
    'An $800,000 home with 20% down ($160,000) and a 25-year Canadian mortgage at 5% has a monthly mortgage payment of about $3,722.27 (loan $640,000), with total out-of-pocket near $4,630.61/month including taxes and insurance.',
} as const;
