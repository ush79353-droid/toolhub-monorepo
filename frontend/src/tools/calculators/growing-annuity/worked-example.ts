/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly growing deposits for 6 years',
  inputs: {
    solveFor: 'finalBalance' as const,
    direction: 'deposit' as const,
    paymentFrequency: 'monthly' as const,
    compoundingFrequency: 'monthly' as const,
    annuityType: 'due' as const,
    startDate: '2024-01-01',
    openingBalance: 0,
    firstPaymentAbs: 1000,
    termYears: 6,
    annualRatePercent: 5,
    periodGrowth: 0.0024662697723036864,
    targetFinalBalance: 0,
  },
  outputs: {
    openingBalance: 0,
    finalBalance: 91514.59727474906,
    periodicPayment: 1000,
    totalPayments: 78682.51020558372,
    totalReturn: 12832.08706916534,
    numberOfPayments: 72,
    lastPaymentDate: '2029-12-01',
    solvedValue: 91514.59727474906,
    direction: 'deposit' as const,
  },
  prose:
    'Depositing 1000 monthly starting 2024-01-01 for 6 years at 5% with ~3% annual payment growth yields a final balance of 91514.59727474906.',
} as const;
