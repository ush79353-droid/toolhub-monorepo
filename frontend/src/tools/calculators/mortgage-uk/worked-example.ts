/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'UK mortgage with deposit and optionals',
  inputs: {
    homePrice: 500_000,
    depositPercent: 25,
    termYears: 25,
    annualRatePercent: 5,
    includeOptionals: true,
    taxesPercent: 1.2,
    homeInsuranceAnnual: 2_500,
    mortgageInsuranceAnnual: 0,
    otherCostsAnnual: 6_000,
    startMonth: 11,
    startYear: 2026,
  },
  outputs: {
    loanAmount: 375000,
    depositAmount: 125000,
    paymentCount: 300,
    interestOnlyMonthly: 1562.5,
    monthlyRepayment: 2192.2126556549256,
    totalMortgagePayments: 657663.7966964777,
    totalInterest: 282663.7966964777,
    taxesMonthly: 500,
    taxesTotal: 150000,
    homeInsuranceMonthly: 208.33333333333334,
    homeInsuranceTotal: 62500,
    otherCostsMonthly: 500,
    otherCostsTotal: 150000,
    outOfPocketMonthly: 3400.545988988259,
    outOfPocketTotal: 1020163.7966964777,
    startLabel: 'Nov 2026',
    payoffLabel: 'Nov 2051',
    formattedMonthlyRepayment: '2,192.21',
    formattedTotalInterest: '282,663.80',
    formattedOutOfPocketMonthly: '3,400.55',
    formattedOutOfPocketTotal: '1,020,163.80',
  },
  prose:
    'A £500,000 home with a 25% deposit over 25 years at 5% APR has a £375,000 loan, monthly repayment of £2,192.21, and with optionals an out-of-pocket monthly cost of £3,400.55 (total £1,020,163.80).',
} as const;
