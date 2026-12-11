/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Zero-fee growth with yearly contributions',
  inputs: {
    initialInvestment: 1000,
    yearlyInvestment: 100,
    durationYears: 5,
    expectedReturnPercent: 0,
    expenseRatioPercent: 0,
    currency: 'USD' as const,
  },
  outputs: {
    grossFutureValue: 1500,
    totalEtfCost: 0,
    netFutureValue: 1500,
    formattedGrossFutureValue: '1,500.00',
    formattedTotalEtfCost: '0.00',
    formattedNetFutureValue: '1,500.00',
  },
  prose:
    'With an initial 1,000, yearly contributions of 100 for 5 years, 0% return and 0% expense ratio, gross and net future value are both 1,500.00 and ETF cost is 0.00.',
} as const;
