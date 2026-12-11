/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mortgage with property tax and homeowners insurance',
  inputs: {
    homeValue: 400000,
    downPayment: 80000,
    annualRatePercent: 6.5,
    termYears: 30,
    interestMethod: 'monthly_us_uk' as const,
    paymentFrequency: 'monthly' as const,
    firstDay: '2025-01-01',
    annualPmiPercent: 0,
    propertyTaxAnnualPercent: 1.2,
    homeownerInsuranceAnnual: 1800,
    otherCostsPeriodic: 0,
  },
  outputs: {
    loanAmount: 320000,
    periodicPayment: 2022.6176751774892,
    paymentCount: 360,
    totalInterest: 408142.3630638903,
    periodicPropertyTax: 400,
    totalPropertyTax: 144000,
    periodicHomeownerInsurance: 150,
    totalHomeownerInsurance: 54000,
    totalEscrowAndOther: 198000,
    totalWithCosts: 926142.3630638903,
    payoffDate: '2055-01-01',
  },
  prose:
    'A $400,000 home with $80,000 down at 6.5% for 30 years has a $320,000 loan, a monthly P&I of about $2,022.62, monthly property tax of $400, monthly insurance of $150, and total costs including escrow of about $926,142.36 through 2055-01-01.',
} as const;
