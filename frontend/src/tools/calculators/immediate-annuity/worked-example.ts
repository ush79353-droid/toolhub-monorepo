/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly withdrawal from a 100000 deposit',
  inputs: {
    mode: 'withdraw' as const,
    paymentFrequency: 'monthly' as const,
    compoundingFrequency: 'monthly' as const,
    annuityType: 'due' as const,
    startDate: '2026-01-01',
    amountToInvest: 100000,
    withdrawalAmount: 0,
    termYears: 10,
    annualRatePercent: 1.5,
    periodGrowth: 0,
    remainingBalance: 0,
  },
  outputs: {
    periodicPayment: 896.7940054434931,
    numberOfPayments: 120,
    totalPayments: 107615.28065321918,
    totalReturn: 7615.280653219335,
    lengthYears: 10,
    ratePercent: 1.5,
  },
  prose:
    'Investing 100000 for 10 years at 1.5% annual return with monthly beginning-of-period withdrawals supports a periodic payment of 896.7940054434931 (120 payments totaling 107615.28065321918).',
} as const;
