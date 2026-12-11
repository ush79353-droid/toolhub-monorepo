/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rate that grows 10000 to 18000 in 10 years monthly',
  inputs: {
    initialBalance: 10000,
    finalBalance: 18000,
    compounding: 'monthly' as const,
    termYears: 10,
    termMonths: 0,
    currency: 'PKR',
  },
  outputs: {
    defined: true,
    surplus: 8000,
    periodsPerYear: 12,
    termYearsExact: 10,
    annualNominalRatePercent: 5.8923,
  },
  prose:
    'Growing an initial balance of 10,000 to 18,000 over 10 years with monthly compounding requires an annual nominal rate of 5.8923% (surplus 8,000).',
} as const;
