/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'SIP MMA: 10,000 start + 1,000 monthly at 6%',
  inputs: {
    mode: 'sip' as const,
    startingBalance: 10000,
    recurringInvestment: 1000,
    contributionFrequency: 'monthly' as const,
    annualReturnPercent: 6,
    years: 1,
    months: 0,
    currency: 'PKR' as const,
  },
  outputs: {
    totalDeposit: 22000,
    totalInterest: 952.34,
    futureValue: 22952.34,
    periods: 12,
    periodRate: 0.005,
    formattedTotalDeposit: '22,000.00',
    formattedTotalInterest: '952.34',
    formattedFutureValue: '22,952.34',
  },
  prose:
    'Starting with 10,000 and investing 1,000 monthly for 1 year at 6% grows to a future value of 22,952.34 (interest 952.34 on 22,000 deposited).',
} as const;
