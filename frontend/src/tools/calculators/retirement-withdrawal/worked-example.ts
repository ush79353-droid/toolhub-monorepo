/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rs100,000 nest egg over 20 years at 4%',
  inputs: {
    mode: 'withdrawal' as const,
    currency: 'PKR' as const,
    balanceAtRetirement: 100_000,
    ageNow: 30,
    retireAge: 50,
    yearsInRetirement: 20,
    withdrawalAmount: 0,
    annualInterestRatePercent: 4,
    inflationBeforePercent: 0,
    inflationAfterPercent: 0,
    paymentFrequency: 'monthly' as const,
    compounding: 'annually' as const,
    timing: 'beginning' as const,
    endBalance: 0,
    baseCalendarYear: 2026,
  },
  outputs: {
    yearsToRetirement: 20,
    yearsInRetirement: 20,
    withdrawalAmount: 600.2536838723407,
    totalPeriods: 240,
    periodRate: 0.0032737397821989145,
    neverDepletes: false,
    depletedExactly: true,
    formattedWithdrawal: 'Rs600.25',
    firstCalendarYear: 2046,
  },
  prose:
    'With a Rs100,000 nest egg, 4% APR (annual compounding), and beginning-of-month withdrawals over 20 years, the sustainable withdrawal is Rs600.25 per month.',
} as const;
