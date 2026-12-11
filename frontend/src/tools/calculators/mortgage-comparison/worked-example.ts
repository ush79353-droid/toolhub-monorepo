/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly US/UK mortgage comparison on a $400,000 home',
  inputs: {
    homeValue: 400000,
    downPayment: 80000,
    annualRatePercent: 6.5,
    termYears: 30,
    interestMethod: 'monthly_us_uk' as const,
    paymentFrequency: 'monthly' as const,
    firstDay: '2025-01-01',
    annualPmiPercent: 0,
    propertyTaxAnnualPercent: 0,
    homeownerInsuranceAnnual: 0,
    otherCostsPeriodic: 0,
  },
  outputs: {
    loanAmount: 320000,
    downPaymentPercent: 20,
    periodicPayment: 2022.6176751774892,
    paymentCount: 360,
    totalPayments: 728142.3630638903,
    totalInterest: 408142.3630638903,
    totalWithCosts: 728142.3630638903,
    payoffDate: '2055-01-01',
  },
  prose:
    'A $400,000 home with an $80,000 down payment at 6.5% for 30 years (monthly US/UK) has a $320,000 loan, a monthly payment of about $2,022.62, total interest of about $408,142.36, and pays off on 2055-01-01.',
} as const;
