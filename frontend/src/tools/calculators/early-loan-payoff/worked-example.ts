/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$200,000 loan at 6% with $200 extra monthly',
  inputs: {
    principal: 200000,
    annualRatePercent: 6,
    compounding: 'monthly' as const,
    termYears: 30,
    termMonths: 0,
    extraMonthly: 200,
    useDecreasingPayments: false,
    currency: 'USD' as const,
  },
  outputs: {
    monthlyRepayment: 1199.1010503055047,
    formattedMonthlyRepayment: '1,199.10',
    totalRepayment: 351875.87164562277,
    formattedTotalRepayment: '351,875.87',
    totalInterest: 151875.8716456217,
    formattedTotalInterest: '151,875.87',
    scheduledPayments: 360,
    actualPayments: 252,
    monthsSaved: 108,
    interestSavings: 79800.50646435987,
    formattedInterestSavings: '79,800.51',
    timeSavedLabel: '9 yrs',
  },
  prose:
    'A $200,000 loan at 6% for 30 years with $200 extra each month pays off in 252 months (9 yrs early) and saves $79,800.51 in interest.',
} as const;
