/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mortgage interest on a $320,000 loan',
  inputs: {
    principal: 320000,
    termMonths: 360,
    interestRatePercent: 6.5,
    compounding: 'monthly_uk_us' as const,
    mortgagePointsPercent: 0,
    upfrontFee: 0,
    annualFee: 0,
    scheduleFrom: '2025-01-01',
  },
  outputs: {
    baseMonthlyPayment: 2022.6176751774892,
    monthlyPayment: 2022.6176751774892,
    aprPercent: 6.5,
    mortgageInterest: 408142.3630638903,
    totalPayments: 728142.3630638961,
    pointsCost: 0,
  },
  prose:
    'A $320,000 loan at 6.5% for 360 months (monthly UK/US compounding) has a monthly payment of about $2,022.62, total interest of about $408,142.36, and an APR of 6.5%.',
} as const;
