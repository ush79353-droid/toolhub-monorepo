/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2-year save for a 1-year sabbatical',
  inputs: {
    savingsPercentage: 50,
    yearsToSave: 2,
    desiredDurationValue: 1,
    durationUnit: 'years' as const,
    monthlyIncome: 5000,
    monthlySavings: 2500,
    currentSavings: 0,
    monthlyExpenses: 3000,
    bufferPercentage: 10,
    currency: 'USD' as const,
  },
  outputs: {
    desiredMonths: 12,
    accumulatedSavings: 60000,
    totalAvailableFund: 60000,
    requiredFund: 36000,
    emergencyBuffer: 3600,
    totalRequired: 39600,
    affordableMonths: 18.18181818181818,
    savingsSurplus: 20400,
    isAffordable: true,
    statusMessage: "You're on track for your sabbatical!",
  },
  prose:
    'Saving $2,500/mo for 2 years at $3,000 monthly expenses with a 10% buffer yields a $60,000 fund, a $20,400 surplus, and about 18.18 affordable months.',
} as const;
