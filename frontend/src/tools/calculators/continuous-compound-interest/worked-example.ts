/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Continuous compound interest, no deposits',
  inputs: {
    initialBalance: 1000,
    interestRatePercent: 4,
    termYears: 20,
    termMonths: 0,
    depositFrequency: 'never' as const,
    depositAmount: 0,
    depositTiming: 'end' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    years: 20,
    depositCount: 0,
    totalDeposits: 1000,
    finalBalance: 2225.54,
    compoundInterest: 1225.54,
    formattedFinalBalance: 'PKR\u00a02,225.54',
    formattedCompoundInterest: 'PKR\u00a01,225.54',
  },
  prose:
    'An initial balance of 1,000 at 4% continuous compound interest for 20 years (no deposits) grows to a final balance of 2,225.54 with compound interest of 1,225.54.',
} as const;
