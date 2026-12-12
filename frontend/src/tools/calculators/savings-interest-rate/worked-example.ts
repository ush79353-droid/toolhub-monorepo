/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rs100k goal with Rs100 monthly deposits over 30 years',
  inputs: {
    savingsGoal: 100_000,
    initialBalance: 0,
    termYears: 30,
    compounding: 'monthly' as const,
    depositAmount: 100,
    depositFrequency: 'monthly' as const,
    depositTiming: 'end' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    requiredRatePercent: 5.976,
    totalDeposited: 36000,
    finalBalance: 100000,
    years: 30,
    alreadyReachableAtZero: false,
    explanation: null,
    formattedRequiredRate: '5.976',
    formattedTotalDeposited: 'PKR 36,000.00',
    formattedFinalBalance: 'PKR 100,000.00',
  },
  prose:
    'Saving toward a Rs100,000 goal with Rs100 end-of-month deposits for 30 years (monthly compounding) requires a 5.976% interest rate; total deposits are Rs36,000 and the final balance is Rs100,000.',
} as const;
