/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lumpsum growth with monthly compounding',
  inputs: {
    solveFor: 'finalBalance' as const,
    currency: 'PKR' as const,
    pv: 1000,
    annualReturnPercent: 10,
    termYears: 10,
    startDateIso: '2023-11-21',
    inflationPercent: 0,
    compounding: 'monthly' as const,
    pmt: 0,
    depositFrequency: 'monthly' as const,
    timing: 'beginning' as const,
    targetFv: 0,
  },
  outputs: {
    openingBalance: 1000,
    finalBalance: 2707.0414908622433,
    realFinalBalance: null,
    periodicDeposit: 0,
    totalDeposits: 0,
    totalReturn: 1707.0414908622433,
    annualReturnPercent: 10,
    termYears: 10,
    depositPeriods: 120,
    compoundPeriods: 120,
    numberOfTransactions: 120,
    inflationPercent: 0,
    endDateIso: '2033-11-21',
  },
  prose:
    'A 1,000 PKR lumpsum at 10% annual return with monthly compounding over 10 years grows to about 2,707.04 PKR (total return about 1,707.04 PKR) by 2033-11-21.',
} as const;
