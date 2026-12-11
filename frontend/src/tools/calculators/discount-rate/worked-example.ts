/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Discount rate from present and future value',
  inputs: {
    presentValue: 1000,
    futureValue: 1500,
    cashFlow: 0,
    termYears: 5,
    compoundFrequency: 'annually' as const,
    cashFlowFrequency: 'annually' as const,
    cashFlowTiming: 'end' as const,
  },
  outputs: {
    annualDiscountRatePercent: 8.447177119769854,
    formattedRate: '8.4472',
    compoundsPerYear: 1,
    termYears: 5,
  },
  prose:
    'A present value of 1000 growing to a future value of 1500 over 5 years with annual compounding implies an annual discount rate of 8.4472%.',
} as const;
