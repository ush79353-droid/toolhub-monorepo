/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 to 5000 over 10 years monthly',
  inputs: {
    initialInvestment: 1000,
    finalAmount: 5000,
    term: 10,
    termUnit: 'yrs' as const,
    compounding: 'monthly' as const,
    periodicCashFlow: 0,
    cashFlowFrequency: 'monthly' as const,
    paymentTiming: 'end' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    termYears: 10,
    compoundingPeriodsPerYear: 12,
    annualRatePercent: 16.202792025882573,
    formattedRate: '16.203',
  },
  prose:
    'Growing 1000 to 5000 over 10 years with monthly compounding requires an annual rate of about 16.203%.',
} as const;
