/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cumulative FD with monthly compounding',
  inputs: {
    depositType: 'cumulative' as const,
    principal: 100000,
    interestRatePercent: 8,
    termYears: 2,
    compounding: 'monthly' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    maturityAmount: 117288.79,
    totalInterest: 17288.79,
    payoutPerPeriod: 0,
    totalPayout: 117288.79,
    formattedMaturityAmount: 'PKR\u00a0117,288.79',
    formattedTotalInterest: 'PKR\u00a017,288.79',
    formattedPayoutPerPeriod: 'PKR\u00a00.00',
    formattedTotalPayout: 'PKR\u00a0117,288.79',
  },
  prose:
    'A cumulative FD of 100000 PKR at 8% for 2 years with monthly compounding matures to 117288.79 PKR, earning 17288.79 PKR interest.',
} as const;
