/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly annuity due deposits to final balance',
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
    periodGrowth: 0,
    targetFinalBalance: 0,
  },
  outputs: {
    openingBalance: 0,
    finalBalance: 84113.27634225767,
    periodicPayment: 1000,
    totalPayments: 72000,
    totalReturn: 12113.276342257668,
    numberOfPayments: 72,
    lastPaymentDate: '2029-12-01',
    solvedValue: 84113.27634225767,
    direction: 'deposit' as const,
  },
  prose:
    'Depositing 1000 monthly as an annuity due for 6 years at 5% annual return (monthly compounding) grows a 0 opening balance to a final balance of 84113.27634225767.',
} as const;
