/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 at 8% monthly compound interest for 20 years',
  inputs: {
    initialBalance: 1000,
    interestRatePercent: 8,
    termYears: 20,
    termMonths: 0,
    compounding: 'monthly' as const,
    depositFrequency: 'never' as const,
    depositAmount: 0,
    depositTiming: 'end' as const,
    currency: 'PKR',
  },
  outputs: {
    finalBalance: 4926.8,
    totalCompoundInterest: 3926.8,
    totalPrincipalContributed: 1000,
    totalDeposits: 0,
    years: 20,
    periodsPerYear: 12,
    formattedFinalBalance: 'PKR\u00a04,926.80',
    formattedInterest: 'PKR\u00a03,926.80',
    formattedPrincipal: 'PKR\u00a01,000.00',
  },
  prose:
    'An initial balance of PKR 1,000.00 compounding monthly at 8% for 20 years grows to PKR 4,926.80, with PKR 3,926.80 of compound interest.',
} as const;
